import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import messages from "../../../messages/en/prReview.json";
import { RunCostBadge, formatCost } from ".";

afterEach(cleanup);

function renderBadge(ui: React.ReactElement) {
  return render(
    <NextIntlClientProvider locale="en" messages={{ prReview: messages }}>
      {ui}
    </NextIntlClientProvider>,
  );
}

describe("formatCost", () => {
  it.each([
    [0.0141, 3, "$0.014"],
    [0.0013, 4, "$0.0013"],
    [1.5, 3, "$1.500"],
    [0.0002, 3, "<$0.001"],
    [0.00001, 4, "<$0.0001"],
    [0, 3, "$0"],
    [null, 3, "—"],
    [undefined, 4, "—"],
  ])("formats %s with %i digits as %s", (usd, digits, expected) => {
    expect(formatCost(usd, digits)).toBe(expected);
  });
});

describe("RunCostBadge", () => {
  it("compact shows only the cost", () => {
    renderBadge(<RunCostBadge variant="compact" costUsd={0.0141} />);
    expect(screen.getByText("$0.014")).toBeInTheDocument();
  });

  it("detailed shows total tokens and cost", () => {
    renderBadge(<RunCostBadge variant="detailed" costUsd={0.0013} tokensIn={8000} tokensOut={1119} />);
    expect(screen.getByText("9,119 tok · $0.0013")).toBeInTheDocument();
  });

  it("detailed keeps the tokens when the cost is unknown", () => {
    renderBadge(<RunCostBadge variant="detailed" costUsd={null} tokensIn={8000} tokensOut={1119} />);
    expect(screen.getByText("9,119 tok · —")).toBeInTheDocument();
  });

  it("detailed is a bare dash when there was no usage", () => {
    renderBadge(<RunCostBadge variant="detailed" costUsd={null} tokensIn={0} tokensOut={0} />);
    expect(screen.getByText("—")).toBeInTheDocument();
  });
});
