/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 2 hours to other units',
  inputs: {
    source: 'hours' as const,
    hours: 2,
    years: null,
    months: null,
    weeks: null,
    days: null,
    minutes: null,
    seconds: null,
    hmsHours: null,
    hmsMinutes: null,
    hmsSeconds: null,
  },
  outputs: {
    source: 'hours' as const,
    hours: 2,
    years: 0.0002281589172490423,
    months: 0.002737907006988508,
    weeks: 0.011904761904761904,
    days: 0.08333333333333333,
    minutes: 120,
    seconds: 7200,
    combined: {
      hours: 2,
      minutes: 0,
      seconds: 0,
      label: '2 hrs 0 min 0 sec',
    },
    explanation:
      '2 hours = 120 minutes\n2 hours = 7200 seconds\n2 hours = 0.083333333333 days\n2 hours = 0.011904761905 weeks',
  },
  prose:
    '2 hours equals 120 minutes, 7200 seconds, or 0.08333333333333333 days.',
} as const;
