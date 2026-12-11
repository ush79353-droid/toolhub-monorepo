/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Positive EVA at 10% WACC',
  inputs: {
    nopat: 750000,
    investedCapital: 1000000,
    waccPercent: 10,
  },
  outputs: {
    eva: 650000,
    capitalCharge: 100000,
    waccDecimal: 0.1,
  },
  prose:
    'With NOPAT of 750000, invested capital of 1000000, and WACC of 10%, the capital charge is 100000 and EVA is 650000.',
} as const;
