/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '45 exclusive days after December 20, 2024',
  inputs: {
    amount: 45,
    unit: 'days' as const,
    fromDate: '2024-12-20',
    toDate: '',
    includeEndDate: false,
    mode: 'forward' as const,
  },
  outputs: {
    startDate: '2024-12-20',
    endDate: '2025-02-03',
    resultDate: '2025-02-03',
    resultLong: 'Monday, February 3, 2025',
    resultHeadline: '45 days after Friday, December 20, 2024',
    appliedDayOffset: 45,
    totalCalendarDays: 45,
  },
  prose:
    '45 exclusive days after Friday, December 20, 2024 is Monday, February 3, 2025 (2025-02-03).',
} as const;
