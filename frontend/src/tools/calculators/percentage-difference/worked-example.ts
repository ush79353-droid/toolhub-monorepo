/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Difference between 80 and 100',
  inputs: {
    first: 80,
    second: 100,
  },
  outputs: {
    percentageDifference: 22.22222222222222,
    absoluteDifference: 20,
    averageMagnitude: 90,
    formattedPrimary: '22.22',
  },
  prose:
    'The percentage difference between 80 and 100 is 22.22222222222222% (absolute difference 20, average magnitude 90, displayed as 22.22%).',
} as const;
