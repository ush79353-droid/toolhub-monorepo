/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'England £40k employment take-home 2026/27',
  inputs: {
    location: 'england' as const,
    taxYear: '2026-27' as const,
    employmentIncome: 40000,
    selfEmploymentIncome: 0,
    rentalIncome: 0,
  },
  outputs: {
    personalAllowance: 12570,
    taxableIncome: 27430,
    incomeTax: 5486,
    class1Ni: 2194.4,
    takeHomePay: 32319.6,
    formattedTakeHome: '£32,319.60',
  },
  prose:
    'For 2026/27 in England, £40,000 employment income yields about £5,486.00 income tax and £2,194.40 NI, for estimated take-home pay of £32,319.60.',
} as const;
