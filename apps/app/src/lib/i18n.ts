import { i18n } from '@lingui/core'
import { getLocales } from 'expo-localization'

import { messages as en } from '@/locales/en/messages.po'
import { messages as es } from '@/locales/es/messages.po'

const catalogs = { en, es }
type Locale = keyof typeof catalogs

function isLocale(value: unknown): value is Locale {
	return typeof value === 'string' && value in catalogs
}

const deviceLocale = getLocales()
	.map((locale) => locale.languageCode)
	.find(isLocale)
const locale = deviceLocale ?? 'en'

i18n.loadAndActivate({ locale, messages: catalogs[locale] })

export { i18n }
