# Run cost

Show what each review run costs, using data the engine already returns. No extra model calls.

## Screens

| # | Screen | What is added | Example |
|---|---|---|---|
| 1 | Pull Requests list | **COST** column between STATUS and UPDATED: total cost of all the PR's agent runs | `$0.014` |
| 2 | PR detail → Agent runs → Timeline | Second line under the time on each completed run: total tokens and cost | `9,119 tok · $0.0013` |
| 3 | Agent run drawer → Stats | **COST** tile between TOKENS and FINDINGS | `$0.0013` |

## Rules

1. **The list shows the sum** of the known costs of all the PR's agent runs (every agent, including re-runs). Deleting a run removes its cost from the sum.
2. Runs with unknown cost (including failed and cancelled ones) are left out of the sum, so it can understate the real spend. If no run has a known cost, the list shows `—`.
3. **Unknown is never zero.** Cost is `null`, shown as `—`, when the model has no price, the provider returned no usage (0 tokens in and out), or the trace predates this feature.
4. A free model that did use tokens has a real cost of zero, shown as `$0`.
5. In the Timeline, a completed run with known tokens but unknown cost shows `9,119 tok · —`. With no usage at all it shows `—`. Failed, cancelled and running rows show no cost line.
6. **Precision:** 3 decimals in the list, 4 in the Timeline and drawer. A positive amount that would round to zero shows as `<$0.001` or `<$0.0001`.
7. The list refreshes after a run finishes or is deleted, without a page reload.

## API (existing routes, additive fields)

| Route | Field |
|---|---|
| `GET /repos/:id/pulls` | `PrMeta.cost_usd: number \| null`, optional |
| `GET /pulls/:id/runs` | `RunSummary.cost_usd: number \| null` |
| `GET /runs/:id/trace` | `RunStats.cost_usd: number \| null`, optional because stored traces lack it |

## Out of scope

- Cost in the verdict banner and the Review runs headers. Adding it later needs `cost_usd` and tokens on `ReviewRecord`.
- The mockup's FINDINGS and Run Review columns in the list
- Cost of failed or cancelled runs: their usage is not captured today
- Backfill: the local DB has no `agent_runs` rows
