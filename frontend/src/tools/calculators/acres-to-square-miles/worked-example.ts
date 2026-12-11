/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 2000 acres to square miles',
  inputs: {
    source: 'acres' as const,
    acres: 2000,
    squareMiles: 3.125,
  },
  outputs: {
    acres: 2000,
    squareMiles: 3.125,
    explanation: '2000 ac ÷ 640 = 3.125 mi²',
  },
  prose:
    '2000 acres convert to 3.125 square miles (2000 ac ÷ 640 = 3.125 mi²).',
} as const;
