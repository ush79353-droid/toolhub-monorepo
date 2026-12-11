/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single filer 2025 wages with withholding',
  inputs: {
    filingStatus: 'single' as const,
    taxYear: 2025 as const,
    age: 30,
    wages: 80000,
    federalWithheld: 9000,
  },
  outputs: {
    totalReportedIncome: 80000,
    adjustedGrossIncome: 80000,
    totalDeductions: 15750,
    deductionType: 'standard',
    taxableIncome: 64250,
    taxBeforeCredits: 9049,
    taxAfterCredits: 9049,
    federalWithholding: 9000,
    refundOrOwed: 49,
    isRefund: false,
    effectiveRatePercent: 11.31,
  },
  prose:
    'A single filer age 30 with $80,000 wages and $9,000 withheld in tax year 2025 has taxable income of $64,250, tax of $9,049 after the standard deduction, and owes about $49.',
} as const;
