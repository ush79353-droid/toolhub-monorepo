/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single filer 2026 AGI $80,000 in Adams County',
  inputs: {
    taxYear: 2026,
    agiEntered: 80_000,
    incomePeriod: 'year' as const,
    payFrequency: 'weekly' as const,
    filingStatus: 'single' as const,
    additionalDependents: 0,
    itemizedDeductions: 0,
    postTaxDeductions: 0,
    assessedHomeValue: 200_000,
    propertyTaxRatePercent: 1.582,
    county: 'adams' as const,
  },
  outputs: {
    annualAgi: 80000,
    illinoisExemptionAllowance: 2925,
    illinoisTaxableIncome: 77075,
    illinoisIncomeTax: 3815.2125,
    federalIncomeTax: 8770,
    combinedIncomeTax: 12585.2125,
    estimatedPropertyTax: 3164,
    countyLabel: 'Adams County',
  },
  prose:
    'A single 2026 filer with $80,000 AGI in Adams County owes about $3,815.21 Illinois income tax on $77,075 taxable income, plus an estimated $3,164 property tax at 1.582%.',
} as const;
