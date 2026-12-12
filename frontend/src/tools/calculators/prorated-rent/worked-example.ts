/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Moving in mid-January on $1,500 rent',
  inputs: {
    monthlyRent: 1500,
    moveStatus: 'moving-in' as const,
    year: 2025,
    month: 1,
    day: 15,
  },
  outputs: {
    daysInMonth: 31,
    chargeableDays: 17,
    dailyRent: 48.38709677419355,
    proratedRent: 822.5806451612904,
  },
  prose:
    'Moving in on January 15, 2025 with $1,500 monthly rent charges 17 of 31 days at $48.38709677419355/day, so prorated rent is $822.5806451612904.',
} as const;
