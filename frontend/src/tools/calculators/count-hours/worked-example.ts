/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Sum hours, minutes, and seconds',
  inputs: {
    values: [
      { value: 2, unit: 'hours' as const },
      { value: 30, unit: 'minutes' as const },
      { value: 45, unit: 'seconds' as const },
    ],
    additional: { value: 15, unit: 'minutes' as const },
  },
  outputs: {
    totalSeconds: 9945,
    totalHours: 2.7625,
    totalMinutes: 165.75,
    hours: 2,
    minutes: 45,
    seconds: 45,
    formattedResult: '2 hrs : 45 min : 45 sec',
  },
  prose:
    'Adding 2 hours, 30 minutes, 45 seconds, and 15 more minutes totals 2 hrs : 45 min : 45 sec (9,945 seconds).',
} as const;
