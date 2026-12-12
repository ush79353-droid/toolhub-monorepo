/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Sixty exclusive days forward',
  inputs: {
    amount: 60,
    unit: 'days' as const,
    fromDate: '2025-07-01',
    toDate: '',
    includeEndDate: false,
    mode: 'forward' as const,
  },
  outputs: {
    startDate: '2025-07-01',
    endDate: '2025-08-30',
    resultDate: '2025-08-30',
    resultLong: 'Saturday, August 30, 2025',
    resultHeadline: '60 days after Tuesday, July 1, 2025',
    calculationMode: 'forward' as const,
    appliedDayOffset: 60,
    exclusiveDays: 60,
    inclusiveDays: 61,
    totalCalendarDays: 60,
    matchesSelectedDuration: true,
  },
  prose:
    'Sixty exclusive calendar days after 2025-07-01 is 2025-08-30 (Saturday, August 30, 2025).',
} as const;
