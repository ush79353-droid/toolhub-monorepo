/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Effective corporate tax rate from EBT and tax paid',
  inputs: {
    earningsBeforeTax: 1000000,
    incomeTaxPaid: 250000,
    currency: 'USD' as const,
  },
  outputs: {
    earningsBeforeTax: 1000000,
    incomeTaxPaid: 250000,
    effectiveRatePercent: 25,
    currency: 'USD',
    formattedRate: '25',
  },
  prose:
    'With earnings before tax of 1,000,000 and income tax paid of 250,000, the effective corporate tax rate is 25%.',
} as const;
