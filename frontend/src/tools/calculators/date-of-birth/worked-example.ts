/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Exact birthday anniversary age',
  inputs: {
    dateOfBirth: '2000-01-15',
    referenceDate: '2026-01-15',
    countHoursAndMinutes: false,
  },
  outputs: {
    years: 26,
    months: 0,
    days: 0,
    totalDays: 9497,
    formattedAge: '26 years, 0 months, 0 days',
  },
  prose:
    'Someone born on 2000-01-15 is exactly 26 years, 0 months, 0 days old on 2026-01-15 (9,497 days).',
} as const;
