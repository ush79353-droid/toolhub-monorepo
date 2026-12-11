/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'LMP due date with a 28-day cycle',
  inputs: {
    lmpDate: '2024-01-01',
    cycleDays: 28,
  },
  outputs: {
    dueDateIso: '2024-10-07',
    gestationDays: 280,
    formattedDueDate: 'Monday, October 7, 2024',
  },
  prose:
    'With an LMP of 2024-01-01 and a 28-day cycle, gestation is 280 days and the estimated due date is 2024-10-07 (Monday, October 7, 2024).',
} as const;
