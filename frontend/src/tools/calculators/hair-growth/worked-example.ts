/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hair growth over six months',
  inputs: {
    growthRate: 1,
    rateUnit: 'cm/month' as const,
    duration: 6,
    durationUnit: 'month' as const,
  },
  outputs: {
    rateCmPerDay: 0.03285488408386209,
    days: 182.62125,
    growthCm: 6,
  },
  prose:
    'At 1 cm/month for 6 months, estimated hair growth is 6 cm.',
} as const;
