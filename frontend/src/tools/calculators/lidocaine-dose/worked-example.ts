/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Plain lidocaine max dose at 50 kg and 0.25%',
  inputs: {
    weightText: '50',
    weightUnit: 'kg' as const,
    concentrationPercent: '0.25',
  },
  outputs: {
    maxDoseMg: 225,
    maxDoseMl: 90,
    mgPerMl: 2.5,
  },
  prose:
    'For a 50 kg patient at 0.25% plain lidocaine, the educational maximum subcutaneous dose is 225 mg (90 mL at 2.5 mg/mL).',
} as const;
