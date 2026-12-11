/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Zero-fee monthly APR matches nominal rate',
  inputs: {
    principal: 10000,
    periodicRate: 0.008333333333333333,
    periods: 24,
    netProceeds: 10000,
    paymentsPerYear: 12,
  },
  outputs: {
    periodicPayment: 461.44926337516654,
    solvedPeriodicRate: 0.008333333333183646,
    aprPercent: 9.999999999820375,
    effectiveAnnualRatePercent: 10.471306743932928,
  },
  prose:
    'A $10,000 loan at 10% nominal interest with 24 monthly payments and no fees has a periodic payment of 461.44926337516654 and an APR of 9.999999999820375% (EAR 10.471306743932928%).',
} as const;
