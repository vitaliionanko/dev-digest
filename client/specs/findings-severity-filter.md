# Findings severity filter

Let the user narrow a review run's findings to one severity, for example to see only the critical ones. Client only: the findings are already loaded, so there are no API, contract or DB changes.

## Screen

PR detail → Agent runs → an open review run. Three filters go on the left of the findings toolbar; "Hide low confidence" stays on the right.

```
[Critical 1] [Warning 4] [Suggestion 2]          Hide low confidence (o)
```

Each filter has its severity icon and color, a label and a count.

## Rules

1. **Exactly three filters:** Critical, Warning and Suggestion. There is no All. Nothing is selected at first, so every finding is shown.
2. **One severity at a time.** Clicking a severity shows only its findings in that run's container. Clicking another switches to it. Clicking the selected one again shows all findings.
3. **Combines with "Hide low confidence"**: a finding must pass both filters.
4. **Counts** show how many findings each filter would display with the current "Hide low confidence" setting. They do not change when a severity is selected. Accepted and dismissed findings are counted, since the list shows them.
5. A severity with a count of 0 stays clickable and shows the existing "No findings match" state. If a run has no findings at all, the filters are hidden.
6. **Only the list is filtered.** The run header, verdict banner, blocker count, score and tab count keep describing the whole run.
7. **Each run has its own filter.** It resets when the run is collapsed or the page is reloaded, like "Hide low confidence".
8. **After a severity click, the first finding is expanded** and the others are collapsed.
9. **Keyboard:** `j`/`k` move through visible findings only, and `a`/`d` never act on a hidden one. Changing either filter moves focus to the first visible finding.
10. **Accessibility:** filters are keyboard-operable buttons that expose their selected state (`aria-pressed`). Severity is never shown by color alone.

## Acceptance checks

Unit tests (`FindingsPanel.test.tsx`):

- Three filters with counts, none selected, every finding shown
- Select, switch, and click again to clear
- Severity and "Hide low confidence" combine, and the counts follow the toggle
- A severity with a count of 0 shows the empty state
- After a filter change, `a`/`d` act on the first visible finding
- A run with no findings shows no filters

E2E (`e2e/specs/04-pr-findings.flow.json`): the seeded run has no Suggestion, so selecting it shows "No findings match", and clicking it again brings the findings back.

## Out of scope

- Selecting several severities, one filter shared by all runs, or a filter saved in the URL
- Filtering by category, file or accepted/dismissed status
- Filtering in the run trace drawer, the Files tab or the PR list
- Existing behavior: when several runs are open, every open panel reacts to `j`/`k`/`a`/`d`
