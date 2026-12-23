# Insights: client

Non-obvious lessons that the code and README do not show. Newest first in each section, one or two lines each.
Format: `- YYYY-MM-DD: what happened → what to do (evidence: path:line)`
Add entries through the `engineering-insights` skill, after the user approves them.

## What Works
_Approaches and solutions that worked._

## What Doesn't Work
_Dead ends and antipatterns, with why they failed._

## Codebase Patterns
_Conventions not obvious from the code._

## Tool & Library Notes
_Dependency quirks._

## Decisions
_Choices made, with the reason._

## Recurring Errors & Fixes
_Repeated error and its fix._

- 2026-12-22: with pnpm 12, `pnpm dev/test/typecheck` fail here with `ERR_PNPM_VERIFY_DEPS_BEFORE_RUN` (it ignores `pnpm.overrides` in package.json) → use pnpm 10, as CI does.

## Session Notes
_Dated summary of one or two lines, only for sessions that produced an insight._

## Open Questions
_What is still unresolved. Remove once answered._
