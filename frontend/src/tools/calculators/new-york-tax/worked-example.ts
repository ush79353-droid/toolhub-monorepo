/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single NYC resident, $80,000 AGI (2025)',
  inputs: {
    taxYear: 2025 as const,
    agiEntered: 80_000,
    incomePeriod: 'year' as const,
    payFrequency: 'weekly' as const,
    filingStatus: 'single' as const,
    nycResident: true,
    additionalDependents: 0,
    itemizedDeductions: 0,
    postTaxDeductions: 0,
  },
  outputs: {
    federalTaxableIncome: 64_250,
    newYorkTaxableIncome: 72_000,
    federalIncomeTax: 9_049,
    newYorkStateTax: 3_795,
    nycIncomeTax: 2665.8900000000003,
    totalIncomeTax: 15509.89,
    effectiveTaxRatePercent: 19.3873625,
  },
  prose:
    'A single NYC resident with $80,000 annual AGI (2025, standard deductions) owes about $9,049 federal, $3,795 NY State, and $2,665.89 NYC tax — $15,509.89 total (about 19.39% effective).',
} as const;
