/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two 30-minute entries',
  inputs: {
    entries: [
      { value: 30, unit: 'minutes' as const },
      { value: 30, unit: 'minutes' as const },
    ],
  },
  outputs: {
    totalSeconds: 3600,
    totalMinutes: 60,
    totalHours: 1,
    days: 0,
    hours: 1,
    minutes: 0,
    seconds: 0,
    formattedResult: '1 hour',
    entriesCount: 2,
    entryLabels: ['30 min', '30 min'],
  },
  prose:
    'Adding 30 minutes and 30 minutes totals 3600 seconds, which formats as 1 hour.',
} as const;
