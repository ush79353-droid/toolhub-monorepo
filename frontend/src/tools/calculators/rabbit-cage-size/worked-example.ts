/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Large rabbit minimum cage size',
  inputs: {
    mode: 'large' as const,
    hopCm: '60',
    widthCm: '90',
    heightCm: '90',
  },
  outputs: {
    lengthCm: 180,
    widthCm: 90,
    heightCm: 135,
    areaM2: 1.62,
  },
  prose:
    'A large rabbit with a 60 cm hop, 90 cm width, and 90 cm height needs a minimum cage of 180 × 90 × 135 cm (1.62 m² floor).',
} as const;
