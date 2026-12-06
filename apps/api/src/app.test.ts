import { expect, test } from 'bun:test'

import { app } from './app'

test('GET /v1/origins returns a page', async () => {
	const res = await app.request('/v1/origins?limit=2')
	expect(res.status).toBe(200)
	const body = await res.json<{ data: unknown[]; next_cursor: string | null }>()
	expect(body.data).toHaveLength(2)
	expect(body.next_cursor).not.toBeNull()
})

test('GET /v1/origins rejects an invalid limit with the error shape', async () => {
	const res = await app.request('/v1/origins?limit=500')
	expect(res.status).toBe(400)
	expect(await res.json()).toMatchObject({ error: { code: 'invalid_request' } })
})

test('GET /v1/origins/:id returns 404 in the error shape', async () => {
	const res = await app.request('/v1/origins/missing')
	expect(res.status).toBe(404)
	expect(await res.json()).toEqual({
		error: { code: 'not_found', message: 'Origin not found' },
	})
})

test('serves the OpenAPI spec', async () => {
	const res = await app.request('/openapi.json')
	const spec = await res.json<{ paths: Record<string, unknown> }>()
	expect(Object.keys(spec.paths)).toContain('/v1/origins')
})
