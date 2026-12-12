/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'TY 2024 single filer progressive tax on $50,000',
  inputs: {
    taxYear: 2024 as const,
    filingStatus: 'single' as const,
    incomeEntered: 50000,
    deductions: 0,
  },
  outputs: {
    taxableIncome: 50000,
    estimatedTax: 6053,
    marginalRate: 0.22,
    effectiveRate: 12.106,
    formattedEstimatedTax: '6,053.00',
    formattedMarginalRate: '22',
    formattedEffectiveRate: '12.106',
  },
  prose:
    'For a 2024 single filer with $50,000 taxable income and no deductions, estimated federal tax is $6,053.00 at a 22% marginal rate (12.106% effective).',
} as const;
