/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'BSA for 80 kg and 180 cm',
  inputs: {
    weightText: '80',
    weightUnit: 'kg',
    heightText: '180',
    heightUnit: 'cm',
    resultUnit: 'm2',
    showAdditional: true,
  },
  outputs: {
    weightKg: 80,
    heightCm: 180,
    methods: {
      duBois: 1.996421022275045,
      mosteller: 2,
      fujimoto: 1.9443627272819302,
      gehanGeorge: 2.0094826854704952,
      haycock: 2.0065598206174218,
    },
    primaryDisplay: 2,
    formattedPrimary: '2.00',
    formattedAdditional: {
      mosteller: '2.00',
      fujimoto: '1.94',
      gehanGeorge: '2.01',
      haycock: '2.01',
    },
    statusHeadline: 'Body surface area (Du Bois)',
    statusDetail: 'Du Bois BSA ≈ 2.00 m².',
  },
  prose:
    'At 80 kg and 180 cm, Du Bois body surface area is about 2.00 m² (Mosteller also 2.00 m²).',
} as const;
