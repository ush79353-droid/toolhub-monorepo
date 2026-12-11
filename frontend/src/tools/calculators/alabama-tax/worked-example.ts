/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single filer $50k AGI in Bessemer',
  inputs: {
    taxYear: 2026,
    agiEntered: 50000,
    incomePeriod: 'year' as const,
    payFrequency: 'weekly' as const,
    filingStatus: 'single' as const,
    jurisdiction: 'bessemer' as const,
    additionalDependents: 0,
    itemizedDeductions: 0,
    postTaxDeductions: 0,
  },
  outputs: {
    annualAgi: 50000,
    standardDeduction: 2500,
    personalExemption: 1500,
    taxableIncome: 46000,
    stateIncomeTax: 2260,
    localOccupationalTax: 500,
    totalTax: 2760,
  },
  prose:
    'A single filer with $50,000 annual AGI in Bessemer has $46,000 taxable income, $2,260 state tax, $500 local tax, and $2,760 total tax.',
} as const;
