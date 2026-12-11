/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Fish oil dose for a 4 kg cat',
  inputs: {
    weightKg: 4,
  },
  outputs: {
    weightKg: 4,
    doseMg: 160,
    interpretation: '≈ 160 mg/day of fish oil omega-3s (40 mg/kg × 4 kg).',
  },
  prose:
    'A 4 kg cat at the teaching rate of 40 mg/kg needs about 160 mg/day of fish oil omega-3s (EPA+DHA).',
} as const;
