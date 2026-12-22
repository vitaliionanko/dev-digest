# Insights: client

Non-obvious lessons that the code and README do not show. Newest first, one or two lines each.
Format: `- YYYY-MM-DD: what happened → what to do`

- 2026-12-22: with pnpm 12, `pnpm dev/test/typecheck` fail here with `ERR_PNPM_VERIFY_DEPS_BEFORE_RUN` (it ignores `pnpm.overrides` in package.json) → use pnpm 10, as CI does.
