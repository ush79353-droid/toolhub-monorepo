/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 kg dog eats 20 g onion',
  inputs: {
    weightKg: 10,
    consumedGrams: 20,
  },
  outputs: {
    weightKg: 10,
    consumedGrams: 20,
    toxicDoseGrams: 25,
    seriousToxicityGrams: 50,
    risk: 'below_toxic' as const,
    interpretation:
      'Consumed 20 g is below the 25 g toxic threshold for this weight — still contact a vet if unsure.',
  },
  prose:
    'For a 10 kg dog that ate 20 g of onion, the toxic threshold is 25 g and serious toxicity is about 50 g, so 20 g is below the toxic threshold.',
} as const;
