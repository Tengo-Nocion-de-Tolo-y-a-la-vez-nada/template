import { Trans, useLingui } from '@lingui/react/macro'
import { useQuery } from '@tanstack/react-query'
import { Stack } from 'expo-router'
import { ActivityIndicator, FlatList, Text, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { api } from '@/lib/api'

export default function Origins() {
	const { t } = useLingui()
	const origins = useQuery({
		queryKey: ['origins'],
		queryFn: async () => {
			const res = await api.v1.origins.$get({ query: { limit: '20' } })
			if (!res.ok) throw new Error(`API ${res.status}`)
			return res.json()
		},
	})

	return (
		<>
			<Stack.Screen options={{ title: t`Coffee origins` }} />
			<FlatList
				style={styles.list}
				contentInsetAdjustmentBehavior="automatic"
				data={origins.data?.data ?? []}
				keyExtractor={(origin) => origin.id}
				ListEmptyComponent={
					origins.isError ? (
						<Text style={styles.muted}>
							<Trans>Couldn't load origins. Is the API running?</Trans>
						</Text>
					) : (
						<ActivityIndicator />
					)
				}
				renderItem={({ item }) => (
					<View style={styles.row}>
						<Text style={styles.title}>
							{item.region}, {item.country}
						</Text>
						<Text style={styles.muted}>
							<Trans>
								{item.altitude_m.min}–{item.altitude_m.max} m ·{' '}
								{item.varieties.join(', ')}
							</Trans>
						</Text>
					</View>
				)}
			/>
		</>
	)
}

const styles = StyleSheet.create((theme) => ({
	list: { flex: 1, backgroundColor: theme.colors.background },
	row: {
		paddingHorizontal: theme.space(4),
		paddingVertical: theme.space(3),
		borderBottomWidth: StyleSheet.hairlineWidth,
		borderBottomColor: theme.colors.border,
	},
	title: { fontSize: 17, fontWeight: '600', color: theme.colors.text },
	muted: { fontSize: 14, color: theme.colors.muted, padding: theme.space(1) },
}))
