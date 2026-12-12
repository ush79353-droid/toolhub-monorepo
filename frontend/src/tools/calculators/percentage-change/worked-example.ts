/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Change from 100 to 150',
  inputs: {
    original: 100,
    next: 150,
  },
  outputs: {
    percentageChange: 50,
    absoluteChange: 50,
    formattedPrimary: '+50.00',
  },
  prose:
    'A change from 100 to 150 is a +50% percentage change (absolute change 50, displayed as +50.00%).',
} as const;
