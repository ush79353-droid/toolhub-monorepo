/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 13 weeks to average months',
  inputs: {
    source: 'weeks' as const,
    weeks: 13,
    months: null,
    years: null,
    days: null,
    hours: null,
    minutes: null,
    seconds: null,
    hmsHours: null,
    hmsMinutes: null,
    hmsSeconds: null,
  },
  outputs: {
    weeks: 13,
    months: 2.9897944516314503,
    days: 91,
    explanation: '13 weeks ≈ 2.99 average months · 91 days',
  },
  prose:
    '13 weeks equals 91 days, which is about 2.99 average Gregorian months (2.9897944516314503 months in the engine).',
} as const;