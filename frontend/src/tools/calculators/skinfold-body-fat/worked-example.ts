/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male 20–29 four-site skinfold body fat',
  inputs: {
    sex: 'male' as const,
    ageBand: '20_29' as const,
    bicep: '6',
    subscapular: '12',
    suprailiac: '10',
    tricep: '10',
    unit: 'mm' as const,
  },
  outputs: {
    sumMm: 38,
    density: 1.0632576766938175,
    bodyFatPercent: 15.5503654948389,
    formattedBodyFatPercent: '15.6',
  },
  prose:
    'A male aged 20–29 with biceps 6 mm, subscapular 12 mm, suprailiac 10 mm, and triceps 10 mm (sum 38 mm) has an estimated body fat of 15.6%.',
} as const;
