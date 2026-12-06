import { setupI18n } from '@lingui/core'
import { I18nProvider } from '@lingui/react'
import { isbot } from 'isbot'
import { renderToReadableStream } from 'react-dom/server'
import { ServerRouter } from 'react-router'
import type { EntryContext } from 'react-router'
import { getMessages, getRequestLocale } from '~/lib/i18n'

export const streamTimeout = 5_000

export default async function handleRequest(
	request: Request,
	responseStatusCode: number,
	responseHeaders: Headers,
	routerContext: EntryContext,
) {
	if (request.method.toUpperCase() === 'HEAD') {
		return new Response(null, {
			status: responseStatusCode,
			headers: responseHeaders,
		})
	}

	const locale = getRequestLocale(request)
	const i18n = setupI18n({
		locale,
		messages: { [locale]: await getMessages(locale) },
	})

	let shellRendered = false
	let status = responseStatusCode
	const body = await renderToReadableStream(
		<I18nProvider i18n={i18n}>
			<ServerRouter context={routerContext} url={request.url} />
		</I18nProvider>,
		{
			signal: AbortSignal.timeout(streamTimeout + 1000),
			onError(error: unknown) {
				status = 500
				if (shellRendered) console.error(error)
			},
		},
	)
	shellRendered = true

	const userAgent = request.headers.get('user-agent')
	if ((userAgent && isbot(userAgent)) || routerContext.isSpaMode) {
		await body.allReady
	}

	responseHeaders.set('Content-Type', 'text/html')
	responseHeaders.append('Vary', 'Accept-Language')
	return new Response(body, { headers: responseHeaders, status })
}
