import { Trans, useLingui } from '@lingui/react/macro'
import type { AppType } from '@project/api'
import { env } from 'cloudflare:workers'
import { hc } from 'hono/client'

import type { Route } from './+types/home'

export function meta() {
	return [
		{ title: 'Project' },
		{ name: 'description', content: 'Open coffee data' },
	]
}

export async function loader() {
	const api = hc<AppType>(env.API_URL)
	const res = await api.v1.origins.$get({ query: { limit: '20' } })
	if (!res.ok) throw new Response('API unavailable', { status: 502 })
	return res.json()
}

export default function Home({ loaderData }: Route.ComponentProps) {
	const { t } = useLingui()

	return (
		<main className="mx-auto max-w-2xl p-6">
			<h1 className="text-3xl font-semibold">
				<Trans>Coffee origins</Trans>
			</h1>
			<ul className="mt-6 divide-y" aria-label={t`Origins`}>
				{loaderData.data.map((origin) => (
					<li key={origin.id} className="py-3">
						<p className="font-medium">
							{origin.region}, {origin.country}
						</p>
						<p className="text-sm text-neutral-600 dark:text-neutral-400">
							<Trans>
								{origin.altitude_m.min}–{origin.altitude_m.max} m ·{' '}
								{origin.varieties.join(', ')}
							</Trans>
						</p>
					</li>
				))}
			</ul>
		</main>
	)
}
