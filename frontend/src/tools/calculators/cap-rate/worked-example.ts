/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cap rate from NOI and property value',
  inputs: {
    noi: 45000,
    propertyValue: 600000,
  },
  outputs: {
    capRatePercent: 7.5,
    display: '7.50',
  },
  prose:
    'A property valued at $600,000 with annual NOI of $45,000 has a capitalization rate of 7.50%.',
} as const;
