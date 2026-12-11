/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Add 366 days from Jan 1 2024 (exclusive)',
  inputs: {
    amount: 366,
    unit: 'days' as const,
    fromDate: '2024-01-01',
    includeEndDate: false,
    mode: 'forward' as const,
  },
  outputs: {
    endDate: '2025-01-01',
    resultDate: '2025-01-01',
    resultLong: 'Wednesday, January 1, 2025',
    appliedDayOffset: 366,
    totalCalendarDays: 366,
  },
  prose:
    'Adding 366 days to January 1, 2024 (exclusive end) lands on January 1, 2025.',
} as const;
