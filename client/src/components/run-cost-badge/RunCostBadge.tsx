/* RunCostBadge — what one agent run cost.
   compact:  "$0.014"              (PR list)
   detailed: "9,119 tok · $0.0013" (run timeline) */
"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { COST_DIGITS, formatCost } from "./helpers";

type RunCostBadgeProps =
  | { variant: "compact"; costUsd: number | null | undefined }
  | {
      variant: "detailed";
      costUsd: number | null | undefined;
      tokensIn: number | null;
      tokensOut: number | null;
    };

export function RunCostBadge(props: RunCostBadgeProps) {
  const t = useTranslations("prReview");
  const cost = formatCost(props.costUsd, COST_DIGITS[props.variant]);
  const tokens = props.variant === "detailed" ? (props.tokensIn ?? 0) + (props.tokensOut ?? 0) : 0;
  return (
    <span className="mono" style={{ whiteSpace: "nowrap" }}>
      {tokens > 0 ? t("cost.withTokens", { tokens, cost }) : cost}
    </span>
  );
}
