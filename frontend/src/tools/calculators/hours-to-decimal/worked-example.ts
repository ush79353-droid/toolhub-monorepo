/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 hour 30 minutes to decimal',
  inputs: {
    hours: 1,
    minutes: 30,
    seconds: 0,
  },
  outputs: {
    decimalHours: 1.5,
    decimalMinutes: 90,
    decimalSeconds: 5400,
    formattedDecimalHours: '1.5',
    formattedDecimalMinutes: '90',
    formattedDecimalSeconds: '5400',
    formattedClock: '1h 30m 0s',
    primaryLabel: '1.5 hrs · 90 min · 5400 sec',
  },
  prose:
    '1 hour 30 minutes 0 seconds equals 1.5 decimal hours, 90 decimal minutes, and 5400 decimal seconds.',
} as const;
