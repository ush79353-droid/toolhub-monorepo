/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Sum three hours-and-minutes rows',
  inputs: {
    entries: [
      { hours: 2, minutes: 30 },
      { hours: 1, minutes: 45 },
      { hours: 3, minutes: 20 },
    ],
  },
  outputs: {
    totalMinutes: 455,
    hours: 7,
    minutes: 35,
    decimalHours: 7.5833,
  },
  prose:
    'Adding 2h 30m, 1h 45m, and 3h 20m totals 455 minutes, or 7 hours 35 minutes (7.5833 decimal hours).',
} as const;
