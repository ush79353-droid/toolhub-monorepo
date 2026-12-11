/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '120 exclusive calendar days from 2023-03-01',
  inputs: {
    amount: 120,
    unit: 'days' as const,
    fromDate: '2023-03-01',
    toDate: '',
    includeStartDate: false,
    lastEdited: 'from' as const,
  },
  outputs: {
    startDate: '2023-03-01',
    endDate: '2023-06-29',
    resultDate: '2023-06-29',
    resultLong: 'Thursday, June 29, 2023',
    appliedDayOffset: 120,
    calculationDirection: 'forward' as const,
    calendarDaysBetweenExclusive: 120,
  },
  prose:
    'Adding 120 exclusive calendar days from March 1, 2023 lands on Thursday, June 29, 2023.',
} as const;
