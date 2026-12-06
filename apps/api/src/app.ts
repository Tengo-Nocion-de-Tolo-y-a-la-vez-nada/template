import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi'
import { getOrigin, getOrigins, originSchema } from '@project/common/origins'
import { cors } from 'hono/cors'

const errorSchema = z.object({
	error: z.object({ code: z.string(), message: z.string() }),
})

const listOrigins = createRoute({
	method: 'get',
	path: '/v1/origins',
	summary: 'List coffee origins',
	request: {
		query: z.object({
			cursor: z.string().optional(),
			limit: z.coerce.number().int().min(1).max(100).default(20),
		}),
	},
	responses: {
		200: {
			description: 'A page of origins',
			content: {
				'application/json': {
					schema: z.object({
						data: z.array(originSchema),
						next_cursor: z.string().nullable(),
					}),
				},
			},
		},
	},
})

const getOriginRoute = createRoute({
	method: 'get',
	path: '/v1/origins/{id}',
	summary: 'Get a coffee origin',
	request: { params: z.object({ id: z.string() }) },
	responses: {
		200: {
			description: 'The origin',
			content: { 'application/json': { schema: originSchema } },
		},
		404: {
			description: 'Not found',
			content: { 'application/json': { schema: errorSchema } },
		},
	},
})

export const app = new OpenAPIHono({
	defaultHook: (result, c) =>
		result.success
			? undefined
			: c.json(
					{ error: { code: 'invalid_request', message: result.error.message } },
					400,
				),
})

app.use('*', cors({ origin: '*', allowMethods: ['GET'] }))

const routes = app
	.openapi(listOrigins, (c) => {
		c.header('Cache-Control', 'public, max-age=300')
		return c.json(getOrigins(c.req.valid('query')), 200)
	})
	.openapi(getOriginRoute, (c) => {
		const origin = getOrigin(c.req.valid('param').id)
		if (!origin) {
			return c.json(
				{ error: { code: 'not_found', message: 'Origin not found' } },
				404,
			)
		}
		c.header('Cache-Control', 'public, max-age=300')
		return c.json(origin, 200)
	})

app.doc('/openapi.json', {
	openapi: '3.1.0',
	info: { title: 'Project API', version: '1' },
})

app.get('/llms.txt', (c) =>
	c.text(`# Project API

> Open data about coffee origins. JSON over HTTPS, no auth for reads, CC BY 4.0 data.

- [OpenAPI spec](/openapi.json): every route and schema
- [MCP server](/mcp): Streamable HTTP, tools \`list_origins\` and \`get_origin\`
- [List origins](/v1/origins): cursor pagination with \`?cursor=&limit=\`
`),
)

app.notFound((c) =>
	c.json({ error: { code: 'not_found', message: 'Route not found' } }, 404),
)

export type AppType = typeof routes
