/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PCR annealing temperature from primer and target Tm',
  inputs: {
    primerTmC: 65.5,
    targetTmC: 88.6,
  },
  outputs: {
    annealingTemperatureC: 66.77,
    interpretation:
      'Ta* ≈ 66.77 °C from primer Tm 65.5 °C and target Tm 88.6 °C.',
  },
  prose:
    'With primer Tm 65.5 °C and target Tm 88.6 °C, the annealing temperature Ta* is 66.77 °C.',
} as const;
