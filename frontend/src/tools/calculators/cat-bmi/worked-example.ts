/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cat BMI from rib cage and leg length',
  inputs: {
    ribCage: 14,
    ribUnit: 'in' as const,
    legLength: 2,
    legUnit: 'in' as const,
  },
  outputs: {
    fbmi: 44.37,
    category: 'obese',
    categoryLabel: 'Obese',
    interpretation:
      'FBMI 44.37 → Obese (ranges: <15 underweight; 15–29.9 normal; 30–41.9 overweight; ≥42 obese).',
  },
  prose:
    'A cat with a 14 in rib cage and 2 in lower-leg length has an FBMI of 44.37, which is Obese.',
} as const;
