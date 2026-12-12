/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'August 2022 excluding weekends',
  inputs: {
    startIso: '2022-08-01',
    endIso: '2022-08-31',
    includeEndDate: true,
    mode: 'exclude-weekends' as const,
    holidays: [] as const,
  },
  outputs: {
    totalCalendarDays: 31,
    businessDays: 23,
    saturdayCount: 4,
    sundayCount: 4,
    weekendDays: 8,
    holidayCount: 0,
    excludedDays: 8,
    startDateLabel: 'August 1, 2022',
    endDateLabel: 'August 31, 2022',
    modeLabel: 'Exclude weekends',
    rangeLabel: 'August 1, 2022 → August 31, 2022 (end included)',
  },
  prose:
    'From August 1, 2022 through August 31, 2022 (end included), excluding weekends, there are 23 working days out of 31 calendar days.',
} as const;