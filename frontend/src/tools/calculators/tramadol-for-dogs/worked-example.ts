/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 kg dog tramadol range',
  inputs: {
    weightKg: '10',
  },
  outputs: {
    weightKg: 10,
    minimumDoseMg: 20,
    maximumDoseMg: 50,
    maximumDoseAllowedMg: 100,
    minimumDoseTablets25mg: 0.8,
    interpretation:
      'Suggested range ≈ 20–50 mg; do not exceed ≈ 100 mg/day without veterinary order (~0.8 × 25 mg at the low end).',
  },
  prose:
    'For a 10 kg dog, the suggested tramadol range is about 20–50 mg, with a daily ceiling near 100 mg (~0.8 × 25 mg tablets at the low end).',
} as const;
