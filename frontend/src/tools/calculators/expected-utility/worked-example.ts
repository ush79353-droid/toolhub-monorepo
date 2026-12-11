/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two-outcome expected utility',
  inputs: {
    probability1: 40,
    value1: 1000,
    probability2: 60,
    value2: 2000,
    currency: 'PKR' as const,
  },
  outputs: {
    expectedUtility: 1600,
    formattedExpectedUtility: 'PKR\u00A01,600.00',
  },
  prose:
    'With a 40% chance of 1,000 and a 60% chance of 2,000, the expected utility is PKR 1,600.00.',
} as const;
