/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '£40,000 employment income Class 1 NI (2026/27)',
  inputs: {
    employmentIncome: 40000,
    selfEmploymentIncome: 0,
    taxYear: '2026-27' as const,
  },
  outputs: {
    totalAnnualIncome: 40000,
    class1Employee: 2194.4,
    class4: 0,
    totalNationalInsurance: 2194.4,
    formattedTotalNationalInsurance: '£2,194.40',
  },
  prose:
    'On £40,000 of employment income in tax year 2026/27, Class 1 employee National Insurance is £2,194.40 (Class 4 is £0.00).',
} as const;
