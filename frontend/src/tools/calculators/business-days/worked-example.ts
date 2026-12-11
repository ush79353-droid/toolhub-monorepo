/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mon–Sun week excluding weekends',
  inputs: {
    startIso: '2025-12-01',
    endIso: '2025-12-07',
    includeEndDate: true,
    mode: 'exclude-weekends' as const,
    holidays: [] as const,
  },
  outputs: {
    totalCalendarDays: 7,
    businessDays: 5,
    saturdayCount: 1,
    sundayCount: 1,
    weekendDays: 2,
    holidayCount: 0,
    excludedDays: 2,
    startDateLabel: 'December 1, 2025',
    endDateLabel: 'December 7, 2025',
    modeLabel: 'Exclude weekends',
    rangeLabel: 'December 1, 2025 → December 7, 2025 (end included)',
  },
  prose:
    'From December 1, 2025 through December 7, 2025 (end included), excluding weekends, there are 5 business days out of 7 calendar days.',
} as const;
