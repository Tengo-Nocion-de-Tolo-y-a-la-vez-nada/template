import { StyleSheet } from 'react-native-unistyles'

const light = {
	colors: {
		background: '#F8F6F2',
		text: '#1C1917',
		muted: '#57534E',
		border: '#E7E5E4',
	},
	space: (n: number) => n * 4,
}

const dark = {
	colors: {
		background: '#0C0A09',
		text: '#F5F5F4',
		muted: '#A8A29E',
		border: '#292524',
	},
	space: light.space,
}

type AppThemes = { light: typeof light; dark: typeof dark }

declare module 'react-native-unistyles' {
	export interface UnistylesThemes extends AppThemes {}
}

StyleSheet.configure({
	themes: { light, dark },
	settings: { adaptiveThemes: true },
})
