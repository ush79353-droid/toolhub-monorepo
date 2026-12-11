/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Avalanche vs minimum payments on two debts',
  inputs: {
    debts: [
      { id: 0, principal: 1000, annualRatePercent: 6, monthlyPayment: 100 },
      { id: 1, principal: 5000, annualRatePercent: 12, monthlyPayment: 200 },
    ],
    currency: 'PKR' as const,
  },
  outputs: {
    totalDebt: 6000,
    formattedTotalDebt: '6,000.00',
    interestSavings: 117.2080583564823,
    formattedInterestSavings: '117.21',
    monthsSaved: 6,
    baselinePayoffMonths: 29,
    baselineTotalInterest: 810.9210301726027,
    avalanchePayoffMonths: 23,
    avalancheTotalInterest: 693.7129718161204,
    formattedAvalancheTotalInterest: '693.71',
  },
  prose:
    'With debts of 1000 at 6% (100/mo) and 5000 at 12% (200/mo), the avalanche method pays off in 23 months with 693.71 interest versus 29 months and about 810.92 on minimums, saving 6 months and about 117.21.',
} as const;
