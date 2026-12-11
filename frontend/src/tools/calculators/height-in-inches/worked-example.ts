/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2 ft 4 in to total inches and metric',
  inputs: {
    source: 'feetInches' as const,
    feet: 2,
    inches: 4,
  },
  outputs: {
    feet: 2,
    inches: 4,
    totalInches: 28,
    centimeters: 71.12,
    meters: 0.7111999999999999,
  },
  prose:
    'A height of 2 ft 4 in is 28 in total, equal to 71.12 cm or 0.7112 m.',
} as const;
