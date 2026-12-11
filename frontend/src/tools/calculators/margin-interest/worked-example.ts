/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Borrowed amount over 30 days at 8%',
  inputs: {
    amountBorrowed: 10000,
    interestRatePercent: 8,
    numberOfDays: 30,
  },
  outputs: {
    marginInterest: 66.66666666666666,
  },
  prose:
    'Borrowing 10000 at 8% annual interest for 30 days (360-day year) incurs margin interest of 66.66666666666666.',
} as const;
