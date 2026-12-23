# server: `@devdigest/api`

Fastify 5 · Drizzle ORM · Zod type provider · Octokit · pnpm

## Commands
- `pnpm dev` · `pnpm typecheck`
- Unit (no Docker): `pnpm exec vitest run --exclude '**/*.it.test.ts'`
- Integration (Docker): `pnpm exec vitest run .it.test`
- Schema change: edit `src/db/schema/*`, then `pnpm db:generate`, then `pnpm db:migrate`

## Map
- `src/modules/<name>/`: features (routes → service → repository)
- `src/adapters/`: external systems, with test doubles in `mocks.ts`
- `src/platform/`: DI container, config, jobs, SSE, errors

## Rules
- New module: export a Fastify plugin from `routes.ts` and register it in `src/modules/index.ts` (no autoload).
- Get adapters and shared repositories from `container`; never construct them in a module.
- Scope every domain query by `workspaceId` from `getContext()`.
- Declare Zod `params`/`body` in the route schema; throw `AppError` subclasses for expected errors.
- Read keys through `container.secrets`, never `process.env`.
- Relative imports end in `.js`.
- Tests that use `test/helpers/pg.ts` must be named `*.it.test.ts`.

## Gotchas
- Migrations do not run on boot. `relation does not exist` means run `pnpm db:migrate`.
- Integration tests skip themselves without Docker, so a green run may have tested nothing.
- Review runs continue in the background after the POST returns; failures appear in the run trace, not the response.
- `src/platform/{prompt,grounding}.ts` only re-export; edit `reviewer-core` instead.

## Do not touch
- `src/platform/local-only.ts` and the `127.0.0.1` bind: the API has no auth, and these are its only protection.
- `src/modules/repo-intel/pipeline/`: use the `container.repoIntel` facade.

## Read when relevant
- API map, env vars, review context: [README.md](README.md)
- Using or changing the code index: [src/modules/repo-intel/README.md](src/modules/repo-intel/README.md)
- Before implementing a feature: [specs/](specs/) · deeper notes: [docs/](docs/)
- At session start, before any work in this module: [INSIGHTS.md](INSIGHTS.md)
