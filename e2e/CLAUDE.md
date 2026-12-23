# e2e: `@devdigest/e2e`

Vercel agent-browser CLI + JSON flows (not Playwright) · npm

## Commands
- `../scripts/e2e.sh`: use this one; isolated, freshly seeded stack
- `npm test`: runs against your dev stack; fails if the DB has any repo besides the seeded one
- One-time setup: `npm i -g agent-browser && agent-browser install`

## Map
`specs/NN-name.flow.json`: flows, run in filename order · `run.ts`: runner · `test-results/`: failure screenshots

## Rules
- Assert with `wait --text` / `wait --url`; locate with `find role|text|label`. Never use the AI `chat` command.
- Flows are read-only on seeded data and must never start a review (it would call an LLM).
- Start URLs with `{BASE}`, never a hard-coded host.

## Gotchas
- Flows share one browser session, so each must open its own start URL.
- Flows depend on `server/src/db/seed.ts` and visible UI text; changing either can break them.

## Read when relevant
- Flow format, env knobs, coverage table: [README.md](README.md)
- Deeper notes: [docs/](docs/)
- At session start, before any work in this module: [INSIGHTS.md](INSIGHTS.md)
