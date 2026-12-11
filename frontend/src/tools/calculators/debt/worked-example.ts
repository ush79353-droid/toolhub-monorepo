/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two-debt payoff method comparison',
  inputs: {
    debts: [
      { balance: 4500, annualRatePercent: 6.2, minPayment: 120 },
      { balance: 12000, annualRatePercent: 18.2, minPayment: 220 },
    ],
    consolidationRatePercent: 9.5,
    prepaidFee: 200,
  },
  outputs: {
    totalDebt: 16500,
    monthlyPayment: 340,
    minPayoffMonths: 117,
    minInterest: 14178.033967482059,
    snowballPayoffMonths: 80,
    snowballInterest: 10695.495782294682,
    avalanchePayoffMonths: 80,
    avalancheInterest: 10695.495782294682,
    consolidationPayoffMonths: 62,
    consolidationInterest: 4403.042809586145,
  },
  prose:
    'With debts of 4500 at 6.2% (120/mo) and 12000 at 18.2% (220/mo), minimum payments take 117 months and about 14178.03 interest, while consolidation at 9.5% with a 200 fee pays off in 62 months with about 4403.04 interest.',
} as const;
