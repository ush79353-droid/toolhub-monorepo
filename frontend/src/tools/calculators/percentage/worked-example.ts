/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '25% of 200',
  inputs: {
    percent: 25,
    number: 200,
  },
  outputs: {
    value: 50,
    formattedPrimary: '50.00',
  },
  prose: '25% of 200 equals 50 (displayed as 50.00).',
} as const;
