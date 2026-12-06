# Project template

The starting point for every project in [Tengo Noción de Tolo y a la vez nada](https://github.com/Tengo-Nocion-de-Tolo-y-a-la-vez-nada): a Bun monorepo with an API, an MCP server, a website and a mobile app, all reading one open dataset of coffee origins.

| Workspace         | What                                                         | Local                               |
| ----------------- | ------------------------------------------------------------ | ----------------------------------- |
| `apps/api`        | Hono on Cloudflare Workers: REST, OpenAPI, `llms.txt`, MCP   | http://localhost:8787               |
| `apps/web`        | React Router on Cloudflare Workers, SSR, English and Spanish | http://localhost:5173               |
| `apps/app`        | Expo (iOS, Android, web)                                     | `bun run --filter @project/app ios` |
| `packages/common` | zod schemas and data functions shared by everything          |                                     |
| `data/`           | Open data (CC BY 4.0)                                        |                                     |

## Run it

```bash
bun install
bun dev
```

No accounts or secrets needed. Try `curl localhost:8787/v1/origins`, or point an MCP client (Claude, the MCP Inspector) at `http://localhost:8787/mcp`.

## Start a project from it

Click **Use this template**, or ask Claude Code with the org plugin to run the `new-project` skill. Then:

1. Rename `@project/*` packages, the Worker names in `wrangler.jsonc`, and the `name`, `slug`, `scheme` and bundle ids in `apps/app/app.json`.
2. Delete the workspaces the first version doesn't need.
3. Replace `data/origins.json` and its schema with your own data, and credit the sources in `data/SOURCES.md`.
4. Fill in the Product section of `AGENTS.md`.

## License

Code: [MIT](LICENSE). Data in `data/`: [CC BY 4.0](data/LICENSE).
