import { describe, expect, test } from 'bun:test'

import { getOrigin, getOrigins, origins } from './origins'

describe('getOrigins', () => {
	test('paginates with a cursor until the end', () => {
		const seen: string[] = []
		let cursor: string | undefined

		do {
			const page = getOrigins({ cursor, limit: 2 })
			seen.push(...page.data.map((origin) => origin.id))
			cursor = page.next_cursor ?? undefined
		} while (cursor)

		expect(seen).toEqual(origins.map((origin) => origin.id))
	})

	test('returns no cursor on the last page', () => {
		expect(getOrigins({ limit: origins.length }).next_cursor).toBeNull()
	})
})

test('getOrigin finds by id', () => {
	const first = origins[0]
	expect(first && getOrigin(first.id)).toEqual(first)
	expect(getOrigin('missing')).toBeUndefined()
})
