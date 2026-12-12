/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '200k loan at 7% for 30 years with tax and insurance',
  inputs: {
    principal: 200000,
    termYears: 30,
    termMonths: 0,
    annualInterestRate: 7,
    annualPropertyTax: 3600,
    annualInsurance: 1200,
  },
  outputs: {
    totalTermMonths: 360,
    monthlyInterestRate: 0.005833333333333334,
    monthlyPrincipalAndInterest: 1330.6049903583648,
    monthlyPropertyTax: 300,
    monthlyHomeownersInsurance: 100,
    monthlyPITI: 1730.6049903583648,
    annualPITI: 20767.25988430038,
    monthlyEscrow: 400,
    totalMortgagePayments: 479017.79652901134,
    totalMortgageInterest: 279017.79652901134,
  },
  prose:
    'A 200000 loan at 7% for 30 years with 3600 annual property tax and 1200 insurance has monthly PITI of 1730.6049903583648 (P&I 1330.6049903583648 + escrow 400).',
} as const;
