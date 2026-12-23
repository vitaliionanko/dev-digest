# client: `@devdigest/web`

Next.js 15 (App Router) · React 19 · TanStack Query 5 · Tailwind 4 · next-intl 3 · pnpm

## Commands
`pnpm dev` · `pnpm typecheck` · `pnpm test` (jsdom, fetch mocked, no API needed)

## Map
- `src/app/`: routes; pages stay thin, features live in colocated `_components/<Name>/`
- `src/lib/hooks/`: all data access, built on `src/lib/api.ts`
- `src/vendor/ui/`: design system (`@devdigest/ui`)
- `messages/en/`: UI text

## Rules
- Components never call `fetch`; add or reuse a hook in `src/lib/hooks/`.
- Component folder: `<Name>.tsx`, `index.ts`, and if needed `styles.ts`, `constants.ts`, `helpers.ts`, `<Name>.test.tsx`.
- Check `@devdigest/ui` before building a component, and import only from its barrel.
- Colors come from CSS variables (`var(--accent)`); hard-coded ones break theming.
- User-facing text goes in `messages/en/*.json`.

## Gotchas
- The CSP in `next.config.mjs` blocks remote images and any API other than `NEXT_PUBLIC_API_BASE`.
- The UI README mentions a `/showcase` route, but it does not exist; the gallery is mounted only by `src/test/smoke.test.tsx`.

## Do not touch
- The CSP: it stops untrusted markdown (LLM output, PR comments) from sending data out. Do not loosen it to fix a loading error.

## Read when relevant
- Route map and which endpoints each page uses: [README.md](README.md)
- Component catalogue and theming: [src/vendor/ui/README.md](src/vendor/ui/README.md)
- Before implementing a feature: [specs/](specs/) · deeper notes: [docs/](docs/)
- At session start, before any work in this module: [INSIGHTS.md](INSIGHTS.md)
