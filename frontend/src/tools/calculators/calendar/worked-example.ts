/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Add years, months, weeks, and days',
  inputs: {
    startIso: '2026-01-10',
    operation: 'add' as const,
    years: 1,
    months: 2,
    weeks: 3,
    days: 5,
  },
  outputs: {
    endDateIso: '2027-04-05',
    totalDays: 450,
    totalWeeks: 64,
    weekRemainderDays: 2,
    dayOfWeek: 'Monday',
    formattedDate: 'Monday, April 5, 2027',
  },
  prose:
    'Adding 1 year, 2 months, 3 weeks, and 5 days to January 10, 2026 lands on Monday, April 5, 2027 (450 days later).',
} as const;
