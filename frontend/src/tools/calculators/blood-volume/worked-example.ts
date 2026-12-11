/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '180 cm and 80 kg',
  inputs: {
    heightText: '180',
    heightUnit: 'cm' as const,
    weightText: '80',
    weightUnit: 'kg' as const,
  },
  outputs: {
    nadlerFemaleMl: 4899.492,
    nadlerMaleMl: 5303.277599999999,
    lbbFemaleMl: 4908.42540943631,
    lbbMaleMl: 5285.9965947775645,
    weightFemaleMl: 5200,
    weightMaleMl: 5600,
  },
  prose:
    'At 180 cm and 80 kg, Nadler estimates about 4,899 mL (female) and 5,303 mL (male); weight-based volumes are 5,200 mL and 5,600 mL.',
} as const;
