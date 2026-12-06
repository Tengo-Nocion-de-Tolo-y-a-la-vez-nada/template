import type { AppType } from '@project/api'
import { hc } from 'hono/client'

// Android emulators reach the host at 10.0.2.2, not localhost.
export const api = hc<AppType>(
	process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8787',
)
