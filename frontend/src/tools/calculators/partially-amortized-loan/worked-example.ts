/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$100,000 loan at 6% with 5-year balloon',
  inputs: {
    fullLoan: 100000,
    annualInterestRatePercent: 6,
    amortYears: 20,
    amortMonths: 0,
    paymentYears: 5,
    paymentMonths: 0,
  },
  outputs: {
    monthlyPayment: 716.4310584781726,
    totalPaid: 42985.86350869036,
    balloon: 84899.59844669627,
    total: 127885.46195538662,
    amortMonthsTotal: 240,
    paymentMonthsTotal: 60,
  },
  prose:
    'A 100,000 principal loan at 6% amortized over 20 years with payments for 5 years has a monthly payment of about 716.43 and a balloon of about 84,899.60.',
} as const;
