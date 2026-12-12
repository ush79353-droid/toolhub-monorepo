/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Exclusive 30 days from March 1, 2023',
  inputs: {
    amount: 30,
    unit: 'days' as const,
    fromDate: '2023-03-01',
    toDate: '',
    includeEndDate: false,
    lastEdited: 'from' as const,
    workingDays: [
      'monday',
      'tuesday',
      'wednesday',
      'thursday',
      'friday',
    ] as const,
    excludeWeekends: true,
    excludeHolidays: false,
    holidays: [] as const,
    customExcludedDates: [] as const,
  },
  outputs: {
    startDate: '2023-03-01',
    endDate: '2023-03-31',
    amount: 30,
    unit: 'days' as const,
    includeEndDate: false,
    calculationMode: 'forward' as const,
    resultDate: '2023-03-31',
    resultLong: 'Friday, March 31, 2023',
    appliedDayOffset: 30,
    exclusiveDays: 30,
    inclusiveDays: 31,
    totalCalendarDays: 30,
    workingDaysCount: 22,
    weekendDays: 8,
    holidayDays: 0,
    customExcludedDays: 0,
  },
  prose:
    'Adding 30 exclusive calendar days from 2023-03-01 lands on Friday, March 31, 2023 (30 calendar days, 22 working days Mon–Fri).',
} as const;
