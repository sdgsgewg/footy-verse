/**
 *
 * @param value
 * @param options
 * @returns string
 */
export function formatEuroValue(
  value: number,
  options?: {
    decimals?: number;
  },
): string {
  const decimals = options?.decimals ?? 2;

  if (!value) return `-`;

  if (value == 0) return `€${value}`;

  if (value >= 1_000_000_000) {
    return `€${(value / 1_000_000_000).toFixed(decimals)}BN`;
  }

  if (value >= 1_000_000) {
    return `€${(value / 1_000_000).toFixed(decimals)}M`;
  }

  return `€${(value / 1000).toFixed(0)}K`;
}
