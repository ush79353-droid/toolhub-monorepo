/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 square mile to square kilometers',
  inputs: {
    source: 'squareMiles' as const,
    value: 1,
    otherUnit: 'm2' as const,
  },
  outputs: {
    squareMiles: 1,
    squareKilometers: 2.589988110336,
    otherValue: 2589988.110336,
    otherUnit: 'm2',
    explanation: '1 mi² = 2.5899881103 km² = 2589988.110336 m²',
  },
  prose:
    '1 square mile equals 2.5899881103 square kilometers (also 2,589,988.110336 m²).',
} as const;
