/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 kg dog at NRC omega-3 dose',
  inputs: {
    weightKg: 10,
    purpose: 'nrc' as const,
    customDoseMg: 0,
  },
  outputs: {
    metabolicWeightKg075: 5.623413,
    doseMgPerKg075: 30,
    totalDoseMg: 168.7024,
  },
  prose:
    'A 10 kg dog at the NRC purpose dose (30 mg per kg^0.75) has metabolic weight 5.623413 kg^0.75 and a total omega-3 dose of 168.7024 mg.',
} as const;
