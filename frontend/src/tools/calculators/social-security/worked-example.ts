/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1970 birth, $1,922 PIA, claim-age comparison',
  inputs: {
    birthYear: 1970,
    lifeExpectancy: 83,
    annualReturnPercent: 5,
    colaPercent: 3,
    piaMonthly: 1922,
  },
  outputs: {
    fraYears: 67,
    fraMonths: 0,
    fraLabel: '67',
    idealClaimAge: 62,
    startingMonthlyBenefit: 1345.3999999999999,
    investedTerminalValue: 764209.5690286024,
    cumulativeNominal: 462976.1267111821,
    monthsPaid: 252,
  },
  prose:
    'For a 1970 birth year with a $1,922 monthly PIA, FRA 67, 3% COLA, 5% return, and life expectancy 83, claiming at 62 starts at about $1,345.40/month and maximizes invested terminal value at roughly $764,209.57.',
} as const;
