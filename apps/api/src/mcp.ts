import { McpServer } from '@modelcontextprotocol/server'
import { getOrigin, getOrigins } from '@project/common/origins'
import { createMcpHandler } from 'agents/mcp/server'
import { z } from 'zod'

function json(value: unknown) {
	return { content: [{ type: 'text' as const, text: JSON.stringify(value) }] }
}

function createServer() {
	const server = new McpServer({ name: 'project', version: '1.0.0' })

	server.registerTool(
		'list_origins',
		{
			description:
				'List coffee origins (country, region, altitude, varieties). Paginate with next_cursor.',
			inputSchema: z.object({
				cursor: z.string().optional(),
				limit: z.number().int().min(1).max(100).default(20),
			}),
			annotations: { readOnlyHint: true },
		},
		async (input) => json(getOrigins(input)),
	)

	server.registerTool(
		'get_origin',
		{
			description: 'Get one coffee origin by id, for example "mx-chiapas".',
			inputSchema: z.object({ id: z.string() }),
			annotations: { readOnlyHint: true },
		},
		async ({ id }) => json(getOrigin(id) ?? { error: 'not_found' }),
	)

	return server
}

export const mcpHandler = createMcpHandler(createServer)
