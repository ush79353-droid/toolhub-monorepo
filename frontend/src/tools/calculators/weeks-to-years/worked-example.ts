/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 50 weeks to average years',
  inputs: {
    source: 'weeks' as const,
    weeks: 50,
    years: null,
    months: null,
    days: null,
    hours: null,
    minutes: null,
    seconds: null,
    hmsHours: null,
    hmsMinutes: null,
    hmsSeconds: null,
  },
  outputs: {
    weeks: 50,
    years: 0.9582674524459777,
    days: 350,
    explanation: '50 weeks ≈ 0.9583 average years · 350 days',
  },
  prose:
    '50 weeks equals 350 days, which is about 0.9583 average Gregorian years (0.9582674524459777 years in the engine).',
} as const;