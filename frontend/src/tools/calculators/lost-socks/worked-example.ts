/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Weekly socks washed for a three-person household',
  inputs: {
    people: 3,
    socksPerPersonPerDay: 2,
  },
  outputs: {
    weeklySocksWashed: 42,
  },
  prose:
    'A household of 3 people washing 2 socks per person per day washes 42 socks per week.',
} as const;
