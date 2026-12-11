/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Impact angle from 5 cm width and 10 cm length',
  inputs: {
    length: '10',
    width: '5',
    lengthUnit: 'cm' as const,
    widthUnit: 'cm' as const,
  },
  outputs: {
    ratio: 0.5,
    angleDegrees: 30.000000000000004,
    angleLabel: '30.00°',
    ratioLabel: '0.50',
  },
  prose:
    'A stain 5 cm wide and 10 cm long has width/length ratio 0.50, so the angle of impact is 30.00°.',
} as const;
