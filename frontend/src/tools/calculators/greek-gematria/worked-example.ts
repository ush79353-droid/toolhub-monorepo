/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Isopsephy value of ΑΛΦΑ',
  inputs: {
    text: 'ΑΛΦΑ',
  },
  outputs: {
    total: 532,
    letterCount: 4,
    additionFormula: '1 + 30 + 500 + 1 = 532',
  },
  prose:
    'The Greek word ΑΛΦΑ has an isopsephy value of 532 (1 + 30 + 500 + 1).',
} as const;
