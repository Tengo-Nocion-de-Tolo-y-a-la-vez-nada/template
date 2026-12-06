import { cloudflare } from '@cloudflare/vite-plugin'
import { lingui } from '@lingui/vite-plugin'
import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import babel from 'vite-plugin-babel'

export default defineConfig({
	plugins: [
		cloudflare({ viteEnvironment: { name: 'ssr' } }),
		tailwindcss(),
		// vite-plugin-babel applies `filter` after a default `include` of /\.jsx?$/, so
		// `include` must cover .ts/.tsx or Lingui macros leak into the runtime bundle.
		babel({
			babelConfig: {
				plugins: ['@lingui/babel-plugin-lingui-macro'],
				presets: [
					['@babel/preset-typescript', { allExtensions: true, isTSX: true }],
				],
			},
			include: /\.[jt]sx?(\?.*)?$/,
		}),
		reactRouter(),
		lingui(),
	],
	resolve: { tsconfigPaths: true },
})
