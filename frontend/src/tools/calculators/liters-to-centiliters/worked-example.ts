/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Liters to centiliters',
  inputs: {
    source: 'liters' as const,
    liters: 2.5,
    centiliters: null,
  },
  outputs: {
    source: 'liters',
    liters: 2.5,
    centiliters: 250,
  },
  prose: '2.5 liters equals 250 centiliters.',
} as const;
