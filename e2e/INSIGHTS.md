# Insights: e2e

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

## Session Notes
_Dated summary of one or two lines, only for sessions that produced an insight._

## Open Questions
_What is still unresolved. Remove once answered._

- 2026-12-29: scripts/e2e.sh starts a second next dev in client/, sharing .next with a running dev server; whether this breaks the dev server is untested → until checked, stop the dev web server first or run the script from a copy of the repo (evidence: scripts/e2e.sh:148)
