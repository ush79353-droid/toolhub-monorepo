/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '250 cc to mL and liters',
  inputs: {
    source: 'cc' as const,
    cc: 250,
    ml: null,
    liters: null,
  },
  outputs: {
    source: 'cc' as const,
    cc: 250,
    ml: 250,
    liters: 0.25,
    explanation: '250 cc = 250 mL = 0.25 L',
  },
  prose: '250 cc equals 250 mL and 0.25 L (250 cc = 250 mL = 0.25 L).',
} as const;
