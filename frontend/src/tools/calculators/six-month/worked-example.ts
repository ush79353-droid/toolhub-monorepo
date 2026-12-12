/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Six calendar months forward',
  inputs: {
    amount: 6,
    unit: 'months' as const,
    fromDate: '2025-06-26',
    toDate: '',
    includeEndDate: false,
    mode: 'forward' as const,
    excludeWeekends: true,
    excludeHolidays: false,
  },
  outputs: {
    startDate: '2025-06-26',
    endDate: '2025-12-26',
    resultDate: '2025-12-26',
    resultLong: 'Friday, December 26, 2025',
    resultHeadline: '6 months after Thursday, June 26, 2025',
    calculationMode: 'forward' as const,
    calendarMonths: 6,
    remainingDays: 0,
    totalCalendarDays: 183,
    exclusiveDays: 183,
    inclusiveDays: 184,
    workingDaysCount: 131,
    weekendDays: 52,
    holidayDays: 0,
    customExcludedDays: 0,
    matchesSelectedDuration: true,
  },
  prose:
    'Six calendar months after 2025-06-26 is 2025-12-26 (Friday, December 26, 2025), spanning 183 exclusive calendar days and 131 working days with weekends excluded.',
} as const;
