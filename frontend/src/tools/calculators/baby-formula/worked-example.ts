/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Formula volume at 2 months, 5 kg',
  inputs: {
    ageRaw: '2',
    ageUnit: 'mos',
    weightRaw: '5',
    weightUnit: 'kg',
  },
  outputs: {
    dailyMl: 750,
    rateLabel: '150 mL/kg/day (5 days–<3 months)',
    feedsLabel: '6–7 feeds/day',
    feedsMid: 6.5,
    perFeedMl: 115.4,
  },
  prose:
    'A 2-month-old weighing 5 kg needs about 750 mL/day of formula (150 mL/kg/day), or about 115.4 mL per feed across 6–7 feeds.',
} as const;
