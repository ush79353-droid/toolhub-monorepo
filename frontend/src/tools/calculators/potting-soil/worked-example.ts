/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rectangular planter 40×20×15 cm',
  inputs: {
    shape: 'rectangular' as const,
    lengthCm: '40',
    widthCm: '20',
    depthCm: '15',
    diameterCm: '30',
    topDiameterCm: '20',
    bottomDiameterCm: '14',
    quantity: '1',
  },
  outputs: {
    volumeCm3: 12000,
    volumeL: 12,
    interpretation: '12 L of potting soil for 1 container(s).',
  },
  prose:
    'One rectangular planter 40 cm long, 20 cm wide, and 15 cm deep needs 12 L of potting soil.',
} as const;
