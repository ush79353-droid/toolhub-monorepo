/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '80 HRB non-austenitic steel',
  inputs: {
    value: 80,
    scale: 'HRB',
    material: 'nonAusteniticSteel',
  },
  outputs: {
    HBW: 141,
    HRB: 80,
    HRC: null,
    HV: 144,
  },
  prose:
    'For non-austenitic steel, 80 HRB converts approximately to 141 HBW and 144 HV (HRC not available on the soft table).',
} as const;
