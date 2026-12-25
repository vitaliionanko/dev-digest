# Insights: server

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

- 2026-12-23: editing src/db/schema while the dev API runs makes tsx watch reload it against the unmigrated DB, so GET /repos/:id/pulls returned 500 → run pnpm db:generate and pnpm db:migrate right after a schema change (evidence: server/package.json:8)

## Session Notes
_Dated summary of one or two lines, only for sessions that produced an insight._

## Open Questions
_What is still unresolved. Remove once answered._
