/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Add 30 days to a date',
  inputs: {
    startDate: '2027-01-01',
    days: 30,
  },
  outputs: {
    resultingDateIso: '2027-01-31',
  },
  prose: 'Adding 30 days to 2027-01-01 lands on 2027-01-31.',
} as const;
