/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 02:30:30 to decimal hours',
  inputs: {
    hours: 2,
    minutes: 30,
    seconds: 30,
  },
  outputs: {
    totalSeconds: 9030,
    totalMinutes: 150.5,
    decimalHours: 2.5083333333333333,
    formattedHours: '2.5083',
    minutesAsHours: 0.5,
    secondsAsHours: 0.008333333333333333,
    primaryLabel: '2.5083 hrs',
  },
  prose:
    '02:30:30 equals 2.5083 decimal hours (9,030 seconds).',
} as const;
