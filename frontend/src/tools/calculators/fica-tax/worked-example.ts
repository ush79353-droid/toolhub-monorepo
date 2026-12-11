/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2026 single employee FICA on 100000 wages',
  inputs: {
    employmentType: 'employee-employer' as const,
    taxYear: 2026 as const,
    filingStatus: 'single' as const,
    income: 100000,
  },
  outputs: {
    employeeSocialSecurity: 6200,
    employerSocialSecurity: 6200,
    employeeMedicare: 1450,
    employerMedicare: 1450,
    additionalMedicare: 0,
    taxpayerTotal: 7650,
    employerTotal: 7650,
    combinedTotal: 15300,
    effectiveTaxpayerRate: 7.65,
    effectiveCombinedRate: 15.3,
    formattedTaxpayerTotal: '7,650.00',
    formattedCombinedTotal: '15,300.00',
  },
  prose:
    'For a single employee with 100000 wages in 2026, taxpayer FICA is 7650 (SS 6200 + Medicare 1450) and combined employee-employer FICA is 15300.',
} as const;
