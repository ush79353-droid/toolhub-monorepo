/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Bust 96 / waist 78 / hips 102 cm → US 12',
  inputs: {
    bustCm: 96,
    waistCm: 78,
    hipsCm: 102,
    fitPreference: 'regular' as const,
  },
  outputs: {
    usSize: '12',
    ukSize: '16',
    euSize: '44',
    internationalSize: 'M',
  },
  prose:
    'Measurements of bust 96 cm, waist 78 cm, and hips 102 cm recommend US size 12 (UK 16 / EU 44 / international M).',
} as const;
