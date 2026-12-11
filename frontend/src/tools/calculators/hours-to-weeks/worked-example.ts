/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '168 hours to weeks',
  inputs: {
    source: 'hours' as const,
    hours: 168,
  },
  outputs: {
    hours: 168,
    weeks: 1,
    years: 0.019165349048919554,
    months: 0.22998418858703465,
    days: 7,
    minutes: 10080,
    seconds: 604800,
    weekFractionLabel: '1',
  },
  prose:
    '168 hours equals 1 week (1 as a week fraction), 7 days, 10,080 minutes, and 604,800 seconds.',
} as const;
