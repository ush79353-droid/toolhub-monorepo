/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Continuity-equation AVA with 2 cm LVOT',
  inputs: {
    lvotCm: 2,
    vtiLvotCm: 20,
    vtiAvCm: 80,
    avaUnit: 'cm2' as const,
  },
  outputs: {
    avaCm2: 0.7853981633974483,
    avaDisplay: 0.7853981633974483,
    formattedAva: '0.7854',
    severityBand: 'severe' as const,
    severityLabel: 'Severe',
  },
  prose:
    'With LVOT diameter 2 cm, LVOT VTI 20 cm, and aortic VTI 80 cm, the continuity-equation AVA is 0.7854 cm² (severe band).',
} as const;
