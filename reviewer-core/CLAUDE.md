# reviewer-core: `@devdigest/reviewer-core`

Pure TypeScript engine: diff → prompt → LLM → grounded findings · npm

## Commands
`npm run typecheck` (also the build; no JS is emitted) · `npm test`

## Map
- `src/review/run.ts`: entry point · `src/prompt.ts`: prompt · `src/grounding.ts`: citation gate
- `src/llm/`: OpenRouter provider, structured output · `src/output/`: GitHub review payload

## Rules
- No DB, GitHub, filesystem or env access. The only side effect is the injected `LLMProvider`.
- Export public API from `src/index.ts`; relative imports end in `.js`.
- Wrap new untrusted prompt sections in `wrapUntrusted()`, and omit a section when it is empty.
- Tests use a stubbed `LLMProvider`: no keys, no network.

## Gotchas
- The server runs this source directly, so missing `node_modules` here crashes the API at boot.
- `@devdigest/shared` resolves to `../server/src/vendor/shared`.

## Do not touch without an explicit request
- `INJECTION_GUARD` in `src/prompt.ts`; do not replace it with keyword filtering.
- The grounding gate, and recomputing the score from surviving findings: never trust the model's own score.

## Read when relevant
- Pipeline diagram and optional prompt slots: [README.md](README.md)
- Before implementing a feature: [specs/](specs/) · deeper notes: [docs/](docs/)
- At session start, before any work in this module: [INSIGHTS.md](INSIGHTS.md)
