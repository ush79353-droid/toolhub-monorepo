/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PHQ-2 items scoring 1 and 2',
  inputs: {
    littleInterest: 1 as const,
    feelingDown: 2 as const,
  },
  outputs: {
    total: 3,
    formattedTotal: '3',
    screenPositive: true,
    screenLabel: 'Positive screen (≥3)',
  },
  prose:
    'With little interest scored 1 and feeling down scored 2, the PHQ-2 total is 3 — a positive screen (≥3).',
} as const;
