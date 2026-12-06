import { I18nProvider } from '@lingui/react'
import { StrictMode, startTransition } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { HydratedRouter } from 'react-router/dom'
import { activateLocale, i18n, isLocale } from '~/lib/i18n'

const lang = document.documentElement.lang
await activateLocale(isLocale(lang) ? lang : 'en')

startTransition(() => {
	hydrateRoot(
		document,
		<StrictMode>
			<I18nProvider i18n={i18n}>
				<HydratedRouter />
			</I18nProvider>
		</StrictMode>,
	)
})
