/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'UK CGT on £12,600 share gains (2026/27)',
  inputs: {
    taxYear: '2026/27' as const,
    capitalGains: 12600,
    assetType: 'shares' as const,
    assetsInTrust: false,
    annualIncome: 20000,
    otherIncome: 0,
  },
  outputs: {
    chargeableGains: 9600,
    capitalGainsTax: 1728,
    formattedCapitalGainsTax: '1,728.00',
    formattedChargeableGains: '9,600.00',
  },
  prose:
    'For 2026/27, £12,600 of share gains with £20,000 taxable income leaves £9,600 chargeable after the £3,000 AEA, and estimated CGT is £1,728.00.',
} as const;
