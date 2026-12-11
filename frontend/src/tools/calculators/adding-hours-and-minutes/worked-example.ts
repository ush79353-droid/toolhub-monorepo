/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2 hours plus 3 hours',
  inputs: {
    entries: [
      { hours: 2, minutes: 0, sign: 1 as const },
      { hours: 3, minutes: 0, sign: 1 as const },
    ],
  },
  outputs: {
    totalMinutes: 300,
    totalHoursWhole: 5,
    remainingMinutes: 0,
    formattedTotal: '5 hours',
    formattedCompact: '5h 0m',
  },
  prose:
    'Adding 2 hours and 3 hours gives a total of 5 hours (5h 0m).',
} as const;
