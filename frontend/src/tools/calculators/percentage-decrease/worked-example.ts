/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Decrease from 100 to 90',
  inputs: {
    initial: 100,
    final: 90,
  },
  outputs: {
    percentageDecrease: 10,
    absoluteDecrease: 10,
    remainingPercentage: 90,
    formattedPrimary: '10.00',
  },
  prose:
    'A decrease from 100 to 90 is a 10% percentage decrease (absolute decrease 10; 90% remaining, displayed as 10.00%).',
} as const;
