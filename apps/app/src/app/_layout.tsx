import '@/lib/unistyles'
import { I18nProvider } from '@lingui/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Stack } from 'expo-router'

import { i18n } from '@/lib/i18n'

const queryClient = new QueryClient()

export default function RootLayout() {
	return (
		<I18nProvider i18n={i18n}>
			<QueryClientProvider client={queryClient}>
				<Stack />
			</QueryClientProvider>
		</I18nProvider>
	)
}
