/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Months from January 1 to June 1 2022',
  inputs: {
    fromIso: '2022-01-01',
    toIso: '2022-06-01',
    includeEndDate: false,
  },
  outputs: {
    totalMonths: 5,
    completeMonths: 5,
    remainingDays: 0,
    referenceMonthDays: 30,
    fractionalMonths: 0,
    includeEndDate: false,
    effectiveToIso: '2022-06-01',
    fromDateIso: '2022-01-01',
    toDateIso: '2022-06-01',
    fromLabel: 'January 1, 2022',
    toLabel: 'June 1, 2022',
    primaryLabel: '5 months',
  },
  prose:
    'From January 1, 2022 to June 1, 2022 (end date excluded) there are 5 complete months and 0 remaining days.',
} as const;
