/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Weekday for December 4, 2026',
  inputs: {
    selectedIso: '2026-12-04',
  },
  outputs: {
    selectedDateLabel: 'December 4, 2026',
    weekday: 'Friday',
    weekdayIndex: 5,
    year: 2026,
    month: 12,
    day: 4,
    isLeapYear: false,
  },
  prose: 'December 4, 2026 falls on a Friday.',
} as const;
