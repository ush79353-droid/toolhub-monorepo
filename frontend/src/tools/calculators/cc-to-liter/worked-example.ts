/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '750 cc to liters',
  inputs: {
    source: 'cc' as const,
    cc: 750,
    liters: null,
  },
  outputs: {
    source: 'cc' as const,
    cc: 750,
    liters: 0.75,
    explanation: '750 cc ÷ 1,000 = 0.75 L',
  },
  prose: '750 cc equals 0.75 L (750 cc ÷ 1,000 = 0.75 L).',
} as const;
