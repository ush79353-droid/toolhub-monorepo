/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'GDS stage 4 moderate cognitive decline',
  inputs: {
    stage: '4',
  },
  outputs: {
    stage: '4',
    stageLabel: 'Moderate cognitive decline',
    duration: 'About 2 years',
    lifeExpectancy: '3–8 years',
  },
  prose:
    'At Global Deterioration Scale stage 4 (moderate cognitive decline), the educational table lists a stage duration of about 2 years and a life-expectancy range of 3–8 years.',
} as const;
