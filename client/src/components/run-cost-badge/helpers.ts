/** Decimals per place: the list is compact, the timeline and trace are precise. */
export const COST_DIGITS = { compact: 3, detailed: 4 } as const;

/**
 * Format a run's USD cost. Unknown (null/undefined) is "—", never "$0.00";
 * a genuine zero (free model) is "$0"; a positive cost too small for the given
 * precision reads "<$0.001" rather than rounding down to zero.
 */
export function formatCost(usd: number | null | undefined, digits: number): string {
  if (usd == null) return "—";
  if (usd === 0) return "$0";
  const fixed = usd.toFixed(digits);
  return Number(fixed) === 0 ? `<$${(10 ** -digits).toFixed(digits)}` : `$${fixed}`;
}
