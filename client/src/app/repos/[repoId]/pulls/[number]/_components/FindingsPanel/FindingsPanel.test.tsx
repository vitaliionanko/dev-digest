import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { FindingRecord } from "@devdigest/shared";
import messages from "../../../../../../../../messages/en/prReview.json";

const { mutate } = vi.hoisted(() => ({ mutate: vi.fn() }));

vi.mock("../../../../../../../lib/hooks/reviews", () => ({
  useFindingAction: () => ({ mutate, isPending: false }),
}));

import { FindingsPanel } from "./FindingsPanel";

afterEach(() => {
  cleanup();
  mutate.mockClear();
});

const FINDINGS: FindingRecord[] = [
  {
    id: "f1",
    severity: "CRITICAL",
    category: "security",
    title: "Hardcoded secret",
    file: "src/config.ts",
    start_line: 11,
    end_line: 11,
    rationale: "A secret is committed.",
    suggestion: null,
    confidence: 0.95,
    kind: "finding",
    trifecta_components: null,
    evidence: null,
    review_id: "r1",
    accepted_at: null,
    dismissed_at: null,
  },
];

function renderWithIntl(ui: React.ReactElement) {
  return render(
    <NextIntlClientProvider locale="en" messages={{ prReview: messages }}>
      {ui}
    </NextIntlClientProvider>,
  );
}

describe("FindingsPanel (smoke)", () => {
  it("renders the toolbar + a finding card", () => {
    renderWithIntl(<FindingsPanel findings={FINDINGS} prId="pr1" />);
    expect(screen.getByText("Hide low confidence")).toBeInTheDocument();
    expect(screen.getByText("Hardcoded secret")).toBeInTheDocument();
  });

  it("shows the empty state when nothing matches", () => {
    renderWithIntl(<FindingsPanel findings={[]} prId="pr1" />);
    expect(screen.getByText("No findings match")).toBeInTheDocument();
  });
});

const MIXED: FindingRecord[] = [
  { ...FINDINGS[0]!, id: "w1", severity: "WARNING", title: "N+1 query", rationale: "One query per user.", confidence: 0.9 },
  { ...FINDINGS[0]!, id: "w2", severity: "WARNING", title: "Missing index", confidence: 0.4 },
  FINDINGS[0]!,
];

const chip = (name: RegExp) => screen.getByRole("button", { name });
const titles = () =>
  ["Hardcoded secret", "N+1 query", "Missing index"].filter((title) => screen.queryByText(title));

describe("FindingsPanel severity filter", () => {
  it("offers three filters with counts, none selected, and shows every finding", () => {
    renderWithIntl(<FindingsPanel findings={MIXED} prId="pr1" />);
    const group = screen.getByRole("group", { name: "Filter by severity" });
    const chips = Array.from(group.querySelectorAll("button"));
    expect(chips.map((c) => c.textContent)).toEqual(["Critical1", "Warning2", "Suggestion0"]);
    expect(chips.every((c) => c.getAttribute("aria-pressed") === "false")).toBe(true);
    expect(titles()).toEqual(["Hardcoded secret", "N+1 query", "Missing index"]);
  });

  it("shows only the clicked severity, switches, and clears on a second click", () => {
    renderWithIntl(<FindingsPanel findings={MIXED} prId="pr1" />);
    fireEvent.click(chip(/Warning/));
    expect(chip(/Warning/)).toHaveAttribute("aria-pressed", "true");
    expect(titles()).toEqual(["N+1 query", "Missing index"]);
    expect(screen.getByText("One query per user.")).toBeInTheDocument(); // first one is expanded

    fireEvent.click(chip(/Critical/));
    expect(chip(/Warning/)).toHaveAttribute("aria-pressed", "false");
    expect(titles()).toEqual(["Hardcoded secret"]);

    fireEvent.click(chip(/Critical/));
    expect(titles()).toEqual(["Hardcoded secret", "N+1 query", "Missing index"]);
  });

  it("combines with hide low confidence, which also updates the counts", () => {
    renderWithIntl(<FindingsPanel findings={MIXED} prId="pr1" />);
    fireEvent.click(chip(/Warning/));
    fireEvent.click(screen.getByRole("switch"));
    expect(titles()).toEqual(["N+1 query"]);
    expect(chip(/Warning/)).toHaveTextContent("Warning1");
    expect(chip(/Critical/)).toHaveTextContent("Critical1");
  });

  it("shows the empty state for a severity with no findings and keeps the filters", () => {
    renderWithIntl(<FindingsPanel findings={MIXED} prId="pr1" />);
    fireEvent.click(chip(/Suggestion/));
    expect(screen.getByText("No findings match")).toBeInTheDocument();
    fireEvent.click(chip(/Suggestion/));
    expect(titles()).toHaveLength(3);
  });

  it("moves keyboard focus to the first visible finding after a filter change", () => {
    renderWithIntl(<FindingsPanel findings={MIXED} prId="pr1" />);
    fireEvent.keyDown(window, { key: "j" });
    fireEvent.click(chip(/Warning/));
    fireEvent.keyDown(window, { key: "a" });
    expect(mutate).toHaveBeenLastCalledWith({ findingId: "w1", action: "accept", prId: "pr1" });

    fireEvent.keyDown(window, { key: "j" });
    fireEvent.click(chip(/Warning/));
    fireEvent.keyDown(window, { key: "d" });
    expect(mutate).toHaveBeenLastCalledWith({ findingId: "f1", action: "dismiss", prId: "pr1" });
  });

  it("shows no filters when the run has no findings", () => {
    renderWithIntl(<FindingsPanel findings={[]} prId="pr1" />);
    expect(screen.queryByRole("group", { name: "Filter by severity" })).not.toBeInTheDocument();
  });
});
