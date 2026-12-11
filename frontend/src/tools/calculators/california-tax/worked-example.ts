/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single filer, $80,000 AGI, 2025',
  inputs: {
    taxYear: 2025 as const,
    agiEntered: 80000,
    incomePeriod: 'year' as const,
    payFrequency: 'weekly' as const,
    filingStatus: 'single' as const,
    additionalDependents: 0,
    itemizedDeductions: 0,
    postTaxDeductions: 0,
    assessedHomeValue: 500000,
    propertyTaxRatePercent: 1.22,
  },
  outputs: {
    federalTaxableIncome: 64250,
    californiaTaxableIncome: 74294,
    federalIncomeTax: 9049,
    californiaIncomeTax: 3194.9799999999996,
    payrollTaxes: 7080,
    totalIncomeAndPayrollTax: 19323.98,
    estimatedPropertyTax: 6099.999999999999,
  },
  prose:
    'A single filer with $80,000 annual AGI in 2025 has federal taxable income of $64,250, California taxable income of $74,294, federal income tax of $9,049, California income tax of about $3,194.98, and payroll taxes of $7,080.',
} as const;
