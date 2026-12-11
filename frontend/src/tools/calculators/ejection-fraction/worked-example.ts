/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'EF from stroke volume and end-diastolic volume',
  inputs: {
    strokeVolumeMl: 72,
    edvMl: 120,
  },
  outputs: {
    ejectionFractionPercent: 60,
  },
  prose:
    'With a stroke volume of 72 mL and an end-diastolic volume of 120 mL, the ejection fraction is 60%.',
} as const;
