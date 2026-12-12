/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One Gregorian year in seconds',
  inputs: {
    source: 'seconds' as const,
    seconds: 31556952,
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
    seconds: 31556952,
    years: 1,
    months: 12,
    weeks: 52.1775,
    days: 365.2425,
    hours: 8765.82,
    minutes: 525949.2,
    combined: {
      hours: 8765,
      minutes: 49,
      seconds: 12,
      label: '8765 hrs 49 min 12 sec',
    },
    explanation: '31556952 seconds = 1 years · 8765 hrs 49 min 12 sec',
  },
  prose:
    '31556952 seconds equals 1 Gregorian year (12 months, 365.2425 days, or 8765 hrs 49 min 12 sec).',
} as const;
