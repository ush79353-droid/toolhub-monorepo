/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 02:30:35 to decimal time',
  inputs: {
    hours: 2,
    minutes: 30,
    seconds: 35,
  },
  outputs: {
    decimalHours: 2.5097222222222224,
    decimalMinutes: 150.58333333333334,
    decimalSeconds: 9035,
    totalSeconds: 9035,
    formattedHours: '2.5097222222',
    formattedMinutes: '150.5833333333',
    formattedSeconds: '9035',
    primaryLabel: '2.5097222222 hrs · 150.5833333333 min · 9035 sec',
  },
  prose:
    '02:30:35 converts to 2.5097222222 decimal hours, 150.5833333333 decimal minutes, and 9035 seconds.',
} as const;
