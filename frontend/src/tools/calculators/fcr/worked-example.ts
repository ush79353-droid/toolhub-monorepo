/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Meat FCR from feed and weight gain',
  inputs: {
    totalFeedKg: 20,
    productType: 'meat' as const,
    startingWeightKg: 10,
    finalWeightKg: 20,
  },
  outputs: {
    totalProductKg: 10,
    fcr: 2,
    fcrLabel: 'FCR (meat)',
    interpretation: 'FCR (meat) ≈ 2.',
  },
  prose:
    'With 20 kg of feed and weight gain from 10 kg to 20 kg, meat FCR is 2.',
} as const;
