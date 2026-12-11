/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age in days from September 15, 1987 to January 20, 2021',
  inputs: {
    dateOfBirth: '1987-09-15',
    currentDate: '2021-01-20',
    unit: 'days' as const,
  },
  outputs: {
    totalDays: 12181,
    completeWeeks: 1740,
    remainingDays: 1,
    calendarYears: 33,
    calendarMonths: 4,
    calendarDaysRemainder: 5,
    totalMonths: 400,
    selectedValue: 12181,
    primaryLabel: '12,181 days',
    exactAgeLabel: '33 years, 4 months, 5 days',
    birthDateLabel: 'September 15, 1987',
    currentDateLabel: 'January 20, 2021',
  },
  prose:
    'Someone born on September 15, 1987 was 12,181 days old on January 20, 2021 (33 years, 4 months, 5 days).',
} as const;
