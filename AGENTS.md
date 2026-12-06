# AGENTS.md

Guidance for humans and coding agents working in this repo. Org-wide rules live in https://github.com/Tengo-Nocion-de-Tolo-y-a-la-vez-nada/.github (`docs/stack.md`, `docs/engineering.md`, `docs/ai.md`); this file only adds what is specific here. Claude Code users install the org plugin: `/plugin install tengo-nocion --marketplace Tengo-Nocion-de-Tolo-y-a-la-vez-nada/.github`.

## Product

This is the org's project template: open data about coffee origins served as a REST API, an MCP server, a website and a mobile app. When you start a real project from it, replace this paragraph with what the project is, who in the coffee chain it serves, and what "done" looks like for them.

Locales: Lingui, with `en` as the source and `es` updated in the same change. Other locales come from Weblate; don't edit them by hand.

## Commands

Use Bun only (never npm, yarn or pnpm).

- `bun install`: works with no secrets.
- `bun dev`: runs the API (`localhost:8787`) and the web app (`localhost:5173`) together.
- `bun run --filter @project/app dev`: Metro for the Expo app. Native modules (Unistyles) need a dev build: `bun run --filter @project/app ios`, not Expo Go.
- `bun run lint` / `bun run typecheck` / `bun run test` / `bun run format`: run across the whole repo.
- `bun run --filter @project/<web|app> lingui:extract`: run after changing any `t` or `<Trans>`. CI fails on catalog drift.

## Architecture

- `data/`: CC BY 4.0 datasets with sources credited in `SOURCES.md`, validated at import by the zod schemas in `packages/common`.
- `packages/common`: zod schemas and pure data functions (`@project/common/<module>`). Shared by every app.
- `apps/api`: Hono on Cloudflare Workers. REST under `/v1`, OpenAPI at `/openapi.json`, `llms.txt`, and a stateless MCP server at `/mcp` (`agents/mcp/server` with `@modelcontextprotocol/server`). It exports `AppType` for the typed `hc` client.
- `apps/web`: React Router 8 on Workers. SSR picks the locale from `Accept-Language`, and loaders call the API through `hc<AppType>(env.API_URL)`.
- `apps/app`: Expo SDK 58 with expo-router, Unistyles, TanStack Query and the same `hc` client (`EXPO_PUBLIC_API_URL`).

## Rules

- Follow the org stack, and document any divergence here with the reason.
- Touch only what the task requires. Before adding a dependency, check the platform and the existing dependencies.
- No personal data, keys or production data in the repo, prompts, fixtures or logs.
- `apps/app` pins `@babel/core` 7: `agents` pulls Babel 8 into the workspace and Metro would load it. Keep the pin until Expo supports Babel 8.
- "Done" needs evidence: green lint, typecheck and tests, plus a screenshot for UI changes or a real response for API changes.

## Ask first

- Production deploys outside the CD pipeline, database migrations, deleting data.
- Adding a paid service or anything that needs a new secret.
- Changing licenses or `data/` sources.
