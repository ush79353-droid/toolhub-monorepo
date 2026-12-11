/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1 hour 30 minutes to decimal time',
  inputs: {
    hours: 1,
    minutes: 30,
    seconds: 0,
  },
  outputs: {
    totalSeconds: 5400,
    decimalHours: 1.5,
    decimalMinutes: 90,
    decimalSeconds: 5400,
    formattedHours: '1.5',
    formattedMinutes: '90',
    formattedSeconds: '5400',
    primaryLabel: '1.5 hrs · 90 min · 5400 sec',
  },
  prose:
    '1 hour 30 minutes equals 1.5 decimal hours, 90 decimal minutes, or 5400 seconds.',
} as const;
