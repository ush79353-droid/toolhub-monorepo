/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly period rate annualized',
  inputs: {
    periodRatePercent: 2,
    period: 'monthly' as const,
  },
  outputs: {
    annualizedReturnPercent: 26.82417945625457,
    formattedRate: '26.82',
    periodsPerYear: 12,
  },
  prose:
    'A 2% monthly return annualizes to 26.82417945625457% (displayed as 26.82%).',
} as const;
