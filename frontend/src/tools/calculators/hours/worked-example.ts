/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Add hours and minutes to a start time',
  inputs: {
    startHhMm: '09:30',
    hours: 5,
    minutes: 45,
  },
  outputs: {
    clock: '15:15',
    daysAhead: 0,
    endMinutes: 915,
  },
  prose:
    'Adding 5 hours and 45 minutes to 09:30 lands at 15:15 the same day (end minutes 915).',
} as const;
