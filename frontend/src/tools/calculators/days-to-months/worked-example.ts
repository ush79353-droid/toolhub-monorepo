/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 2000 hours to months and related units',
  inputs: {
    source: 'hours' as const,
    value: 2000,
  },
  outputs: {
    days: 83.33333333333333,
    years: 0.22815891724904228,
    months: 2.7379070069885074,
    weeks: 11.904761904761903,
    hours: 2000,
    minutes: 119999.99999999999,
    seconds: 7200000,
    combinedLabel: '2000 h 0 min 0 s',
    explanation: '83.333333333333 day = 2000 h · 2000 h 0 min 0 s',
  },
  prose:
    '2000 hours equals about 83.333 days, or roughly 2.738 average months (and 11.905 weeks).',
} as const;
