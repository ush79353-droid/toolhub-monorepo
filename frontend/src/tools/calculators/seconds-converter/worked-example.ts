/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3600 seconds across time units',
  inputs: {
    source: 'seconds' as const,
    seconds: 3600,
    years: null,
    months: null,
    weeks: null,
    days: null,
    hours: null,
    minutes: null,
    hmsHours: null,
    hmsMinutes: null,
    hmsSeconds: null,
  },
  outputs: {
    seconds: 3600,
    milliseconds: 3600000,
    years: 0.00011407945862452115,
    months: 0.001368953503494254,
    weeks: 0.005952380952380952,
    days: 0.041666666666666664,
    hours: 1,
    minutes: 60,
    combined: {
      hours: 1,
      minutes: 0,
      seconds: 0,
      label: '1 hrs 0 min 0 sec',
    },
    explanation: '3600 sec = 60 min = 1 hrs · 1 hrs 0 min 0 sec',
  },
  prose:
    '3600 seconds equals 60 minutes, 1 hour, or about 0.0416666667 days (1 hrs 0 min 0 sec).',
} as const;
