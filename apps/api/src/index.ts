import { app } from './app'
import { mcpHandler } from './mcp'

export default {
	fetch(request, env, ctx) {
		if (new URL(request.url).pathname === '/mcp') {
			return mcpHandler(request, env, ctx)
		}
		return app.fetch(request, env, ctx)
	},
} satisfies ExportedHandler<Env>
