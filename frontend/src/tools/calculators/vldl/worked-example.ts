/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Friedewald VLDL from 125 mg/dL triglycerides',
  inputs: {
    triglycerides: '125',
    unit: 'mg/dL' as const,
    showNormalRange: true,
  },
  outputs: {
    friedewaldMgDl: 25,
    friedewaldDisplay: 25,
    wilsonMgDl: 20.75,
    wilsonDisplay: 20.75,
    inNormalRangeFriedewald: true,
  },
  prose:
    'With triglycerides of 125 mg/dL, Friedewald VLDL-C is 25 mg/dL (within the teaching range) and Wilson estimates 20.75 mg/dL.',
} as const;