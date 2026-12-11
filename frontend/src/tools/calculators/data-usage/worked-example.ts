/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Video streaming monthly data',
  inputs: {
    rateGbH: 3,
    hoursPerDay: 2,
    daysPerMonth: 30,
  },
  outputs: {
    monthlyGb: 180,
  },
  prose:
    'Streaming video at 3 GB/h for 2 hours a day over 30 days uses 180 GB of data.',
} as const;
