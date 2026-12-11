/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Milk chocolate dose for a 4 kg cat',
  inputs: {
    weightKg: 4,
    chocolateTypeId: 'milk' as const,
    amountGrams: 10,
  },
  outputs: {
    totalMethylxanthinesMg: 23,
    doseMgPerKg: 5.75,
    theobromineDoseMgPerKg: 5,
    caffeineDoseMgPerKg: 0.75,
    band: 'likely_ok',
    prognosis:
      'Likely low risk on this estimate — still monitor and call a vet if unsure.',
    interpretation:
      '5.75 mg/kg total methylxanthines from 10 g Milk chocolate.',
  },
  prose:
    'A 4 kg cat that ate 10 g of milk chocolate receives 5.75 mg/kg methylxanthines (likely_ok band).',
} as const;
