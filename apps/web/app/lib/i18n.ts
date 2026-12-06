import { i18n, type Messages } from '@lingui/core'

export const locales = ['en', 'es'] as const
export type Locale = (typeof locales)[number]

const catalogs: Record<Locale, () => Promise<{ messages: Messages }>> = {
	en: () => import('../locales/en/messages.po'),
	es: () => import('../locales/es/messages.po'),
}

export function isLocale(value: unknown): value is Locale {
	return typeof value === 'string' && value in catalogs
}

export function getRequestLocale(request: Request): Locale {
	const header = request.headers.get('accept-language') ?? ''
	const preferred = header
		.split(',')
		.map((part) => part.split(';')[0]?.trim().slice(0, 2).toLowerCase())
		.find(isLocale)
	return preferred ?? 'en'
}

export async function getMessages(locale: Locale) {
	return (await catalogs[locale]()).messages
}

export async function activateLocale(locale: Locale) {
	i18n.loadAndActivate({ locale, messages: await getMessages(locale) })
}

export { i18n }
