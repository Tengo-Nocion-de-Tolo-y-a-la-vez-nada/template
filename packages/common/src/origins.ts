import { z } from 'zod'

import data from '../../../data/origins.json'

export const originSchema = z.object({
	id: z.string().regex(/^[a-z0-9-]+$/),
	country: z.string().length(2).describe('ISO 3166-1 alpha-2 code'),
	region: z.string(),
	altitude_m: z.object({ min: z.number().int(), max: z.number().int() }),
	varieties: z.array(z.string()).min(1),
})

export type Origin = z.infer<typeof originSchema>

export const origins: Origin[] = z.array(originSchema).parse(data)

export function getOrigins({
	cursor,
	limit,
}: {
	cursor?: string
	limit: number
}) {
	const start = cursor
		? origins.findIndex((origin) => origin.id === cursor) + 1
		: 0
	const page = origins.slice(start, start + limit)
	const last = page.at(-1)
	const hasMore = start + limit < origins.length

	return { data: page, next_cursor: hasMore && last ? last.id : null }
}

export function getOrigin(id: string) {
	return origins.find((origin) => origin.id === id)
}
