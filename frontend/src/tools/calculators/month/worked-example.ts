/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Complete months from January 1 to July 1',
  inputs: {
    startIso: '2026-01-01',
    endIso: '2026-07-01',
  },
  outputs: {
    totalMonths: 6,
    completeMonths: 6,
    remainingDays: 0,
    totalCalendarMonths: 6,
    isReverse: false,
    startDate: '2026-01-01',
    endDate: '2026-07-01',
    startLabel: 'January 1, 2026',
    endLabel: 'July 1, 2026',
    primaryLabel: '6 months',
  },
  prose:
    'From January 1, 2026 to July 1, 2026 there are 6 complete months and 0 remaining days (calendar month index difference 6).',
} as const;
