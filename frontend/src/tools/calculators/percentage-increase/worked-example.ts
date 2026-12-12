/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Increase from 100 to 150',
  inputs: {
    initial: 100,
    final: 150,
  },
  outputs: {
    percentageIncrease: 50,
    absoluteIncrease: 50,
    formattedPrimary: '50.00',
  },
  prose:
    'An increase from 100 to 150 is a 50% percentage increase (absolute increase 50, displayed as 50.00%).',
} as const;
