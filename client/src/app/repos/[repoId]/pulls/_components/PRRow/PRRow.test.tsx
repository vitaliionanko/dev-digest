import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { PrMeta } from "@/lib/types";
import messages from "../../../../../../../messages/en/prReview.json";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

import { PRRow } from "./PRRow";

afterEach(cleanup);

function renderRow(cost_usd: number | null) {
  const pr: PrMeta = {
    id: "p1",
    number: 482,
    title: "Add rate limiting",
    author: "marisa.koch",
    branch: "feat/rl",
    base: "main",
    head_sha: "a1b2c3d4",
    additions: 247,
    deletions: 38,
    files_count: 9,
    status: "reviewed",
    updated_at: new Date().toISOString(),
    score: 61, // set, so the only "—" in the row can be the cost
    cost_usd,
  };
  return render(
    <NextIntlClientProvider locale="en" messages={{ prReview: messages }}>
      <PRRow pr={pr} repoId="r1" />
    </NextIntlClientProvider>,
  );
}

describe("PRRow — cost", () => {
  it("shows the PR's total cost", () => {
    renderRow(0.0141);
    expect(screen.getByText("$0.014")).toBeInTheDocument();
  });

  it("shows a dash when the cost is unknown", () => {
    renderRow(null);
    expect(screen.getByText("—")).toBeInTheDocument();
  });
});
