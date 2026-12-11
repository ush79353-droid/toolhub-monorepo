/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '25-5-10 fertilizer on a 50 m² lawn',
  inputs: {
    lawnAreaM2: 50,
    nLabelPct: 25,
    pLabelPct: 5,
    kLabelPct: 10,
    nRateKgHa: 48.8243106,
  },
  outputs: {
    fertilizerRateKgHa: 195.3,
    fertilizerWeightKg: 0.98,
    appliedPRateKgHa: 9.8,
    appliedKRateKgHa: 19.5,
    bagCount: null,
    interpretation:
      'Apply about 0.98 kg of fertilizer (195.3 kg/ha) to supply the target N rate; this also applies ~9.8 kg/ha P₂O₅ and ~19.5 kg/ha K₂O.',
  },
  prose:
    'A 50 m² lawn with 25-5-10 fertilizer at an N rate of 48.8243106 kg/ha needs about 0.98 kg of product (195.3 kg/ha), applying ~9.8 kg/ha P₂O₅ and ~19.5 kg/ha K₂O.',
} as const;
