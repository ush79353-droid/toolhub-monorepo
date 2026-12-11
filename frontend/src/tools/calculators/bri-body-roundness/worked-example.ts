/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'BRI for 180 cm height and 90 cm waist',
  inputs: {
    heightText: '180',
    heightUnit: 'cm',
    waistText: '90',
    waistUnit: 'cm',
  },
  outputs: {
    bri: 3.3588030217017035,
    formattedBri: '3.36',
    statusHeadline: 'Body Roundness Index computed.',
    statusDetail: 'Thomas equation with height 180.00 cm and waist 90.00 cm.',
  },
  prose:
    'A height of 180 cm and waist of 90 cm give a Body Roundness Index of 3.36.',
} as const;
