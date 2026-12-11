/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Chronological age in years, months, and days',
  inputs: {
    dateOfBirth: '1989-04-04',
    currentDate: '2022-07-05',
  },
  outputs: {
    years: 33,
    months: 3,
    days: 1,
    totalDays: 12145,
    totalMonths: 399,
    decimalYears: 33.25188059987543,
    formattedAge: '33 years, 3 months, 1 day',
    birthDateLabel: 'April 4, 1989',
    currentDateLabel: 'July 5, 2022',
    exactAgeLabel: '33 years, 3 months, 1 day',
    primaryLabel: '33 years, 3 months, 1 day',
  },
  prose:
    'Born on April 4, 1989, by July 5, 2022 you are 33 years, 3 months, and 1 day old.',
} as const;
