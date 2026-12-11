/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Friedewald LDL from a lipid panel',
  inputs: {
    totalCholesterol: 230,
    hdl: 47,
    triglycerides: 133,
    unit: 'mg/dL' as const,
  },
  outputs: {
    ldlMgDl: 156.4,
    formattedLdl: '156.4',
    unit: 'mg/dL' as const,
    method: 'friedewald' as const,
    novelFactor: null,
  },
  prose:
    'With total cholesterol 230 mg/dL, HDL 47 mg/dL, and triglycerides 133 mg/dL, the Friedewald LDL estimate is 156.4 mg/dL.',
} as const;
