/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Days from May 20 to July 5 2022',
  inputs: {
    fromIso: '2022-05-20',
    toIso: '2022-07-05',
    includeEndDate: false,
    unit: 'days' as const,
    workingDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'] as const,
    excludeWeekends: true,
    excludeHolidays: false,
    holidays: [] as const,
    customExcludedDates: [] as const,
  },
  outputs: {
    totalDays: 46,
    resultLabel: '46 days',
    weekdayCalendarDays: 32,
    weekendCalendarDays: 14,
    businessDays: 32,
    fromDateLabel: 'May 20, 2022',
    toDateLabel: 'July 5, 2022',
  },
  prose:
    'From May 20, 2022 to July 5, 2022 (end date excluded) there are 46 calendar days, including 32 weekdays and 14 weekend days.',
} as const;
