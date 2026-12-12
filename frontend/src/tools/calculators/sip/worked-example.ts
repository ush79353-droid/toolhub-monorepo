/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly SIP over 10 years',
  inputs: {
    monthlyAmount: 10_000,
    years: 10,
    annualReturnPercent: 12,
  },
  outputs: {
    totalInvestment: 1_200_000,
    maturityAmount: 2323390.7635194054,
    multiplicationFactor: 1.9361589695995045,
  },
  prose:
    'Investing 10,000 monthly for 10 years at 12% annual return grows a total investment of 1,200,000 to a maturity amount of about 2,323,390.76 (multiplication factor 1.9362).',
} as const;
