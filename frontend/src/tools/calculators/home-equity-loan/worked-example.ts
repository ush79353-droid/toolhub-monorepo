/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Home equity loan monthly payment',
  inputs: {
    principal: 150000,
    annualRatePercent: 8,
    termYears: 15,
  },
  outputs: {
    monthlyPayment: 1433.4781264955348,
    paymentCount: 180,
    totalOfPayments: 258026.06276919626,
    totalInterest: 108026.06276919626,
    formattedMonthlyPayment: '1,433.48',
    formattedTotalOfPayments: '258,026.06',
    formattedTotalInterest: '108,026.06',
  },
  prose:
    'A $150,000 home equity loan at 8% for 15 years has a monthly payment of $1,433.48, with total payments of $258,026.06 and total interest of $108,026.06.',
} as const;
