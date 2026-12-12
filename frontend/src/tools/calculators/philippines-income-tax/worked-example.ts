/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Employed ₱25,000/mo CY 2025',
  inputs: {
    employmentStatus: 'employed' as const,
    monthlyIncome: 25000,
  },
  outputs: {
    sss: 1250,
    philHealth: 625,
    pagIbig: 200,
    totalContributions: 2075,
    taxableIncome: 22925,
    withholdingTax: 313.8,
    netPayAfterDeductions: 22611.2,
    taxYearLabel: '2025',
  },
  prose:
    'An employed worker earning ₱25,000/mo in CY 2025 pays ₱2,075 in contributions and ₱313.80 withholding tax, for net pay after deductions of ₱22,611.20.',
} as const;
