/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Snowball vs minimum payments on two debts',
  inputs: {
    debts: [
      { balance: 1500, annualRatePercent: 2.5, minPayment: 120 },
      { balance: 4000, annualRatePercent: 6.2, minPayment: 150 },
    ],
    paymentIncrease: 0,
  },
  outputs: {
    totalDebt: 5500,
    totalCurrentMonthlyPayment: 270,
    newMonthlyPayment: 270,
    minPayoffMonths: 29,
    minTotalInterest: 336.47187772615666,
    snowballPayoffMonths: 22,
    snowballTotalInterest: 291.2983394498885,
  },
  prose:
    'With debts of 1500 at 2.5% (120/mo) and 4000 at 6.2% (150/mo), the snowball method pays off in 22 months with about 291.30 interest versus 29 months and about 336.47 on minimums.',
} as const;
