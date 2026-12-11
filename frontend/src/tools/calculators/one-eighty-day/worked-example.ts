/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '180 exclusive calendar days from 2023-03-01',
  inputs: {
    amount: 180,
    unit: 'days' as const,
    fromDate: '2023-03-01',
    toDate: '',
    includeEndDate: false,
    lastEdited: 'from' as const,
    excludeWeekends: true,
    excludeHolidays: false,
  },
  outputs: {
    startDate: '2023-03-01',
    endDate: '2023-08-28',
    resultDate: '2023-08-28',
    resultLong: 'Monday, August 28, 2023',
    appliedDayOffset: 180,
    totalCalendarDays: 180,
    calculationMode: 'forward' as const,
    workingDaysCount: 128,
  },
  prose:
    'Adding 180 exclusive calendar days from March 1, 2023 lands on Monday, August 28, 2023 (180 calendar days; 128 Mon–Fri working days).',
} as const;
