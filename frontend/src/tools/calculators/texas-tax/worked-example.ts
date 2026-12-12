/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Texas single filer with Anderson County property',
  inputs: {
    taxYear: 2026 as const,
    agiEntered: 80_000,
    incomePeriod: 'year' as const,
    payFrequency: 'weekly' as const,
    filingStatus: 'single' as const,
    additionalDependents: 0,
    itemizedDeductions: 0,
    postTaxDeductions: 0,
    assessedHomeValue: 200_000,
    propertyTaxRatePercent: 0.919,
    county: 'anderson' as const,
  },
  outputs: {
    annualAgi: 80000,
    federalDeductionUsed: 16100,
    federalTaxableIncome: 63900,
    federalIncomeTax: 8770,
    texasStateIncomeTax: 0,
    combinedIncomeTax: 8770,
    incomeTaxPerPayPeriod: 168.65384615384616,
    afterIncomeTax: 71230,
    postTaxDeductionsAnnual: 0,
    netAfterPostTax: 71230,
    takeHomePerPayPeriod: 1369.8076923076924,
    payPeriodsPerYear: 52,
    propertyTaxRatePercent: 0.919,
    estimatedPropertyTax: 1838,
    countyLabel: 'Anderson County',
    propertyRateSourceYear: 'ACS 2020–2024',
  },
  prose:
    'A single filer with $80,000 annual AGI in 2026 owes about $8,770 federal income tax ($168.65 per weekly paycheck) and $0 Texas state income tax, with an estimated $1,838 Anderson County property tax on a $200,000 home at 0.919%.',
} as const;
