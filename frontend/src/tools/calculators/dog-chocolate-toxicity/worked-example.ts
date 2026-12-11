/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Milk chocolate toxicity for a 10 kg dog',
  inputs: {
    weightKg: 10,
    chocolateTypeId: 'milk' as const,
    amountGrams: 100,
  },
  outputs: {
    totalMethylxanthinesMg: 226,
    doseMgPerKg: 22.6,
    band: 'gi_signs',
    prognosis:
      'Possible vomiting/diarrhea risk — contact a veterinarian promptly.',
    interpretation:
      '22.6 mg/kg from 100 g Milk chocolate (226 mg total).',
  },
  prose:
    'A 10 kg dog that eats 100 g of milk chocolate gets about 22.6 mg/kg (226 mg total), in the possible GI-signs band.',
} as const;
