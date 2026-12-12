/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lump sum vs COLA pension break-even',
  inputs: {
    retirementAge: 65,
    lumpSum: 800_000,
    annualReturnPercent: 5,
    monthlyPension: 5_000,
    colaPercent: 3.5,
  },
  outputs: {
    breakEvenAge: 80.16666666666667,
    yearsToDepletion: 15.166666666666666,
    breakEvenLabel: 'Age 80 + 2 mo',
  },
  prose:
    'At retirement age 65 with an 800,000 lump sum, 5% return, 5,000 monthly pension, and 3.5% COLA, the invested balance depletes at about age 80 + 2 mo.',
} as const;
