/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ages 4–6 with adult seafood-pattern EPA+DHA',
  inputs: {
    ageBand: '4_6_years' as const,
    specialRequirement: 'adult_seafood_pattern' as const,
    dosageUnit: 'mg' as const,
  },
  outputs: {
    statusHeadline: 'Educational omega-3 guidance',
    statusDetail:
      'Age (4_6_years): EPA/DHA AI not established — No EPA/DHA AI established. Special (adult_seafood_pattern): 250 mg (food_pattern_average).',
    ageRecommendedFishOilDosageLabel: 'No EPA/DHA AI established',
    specialFishOilDosageMg: 250,
    specialDosageKind: 'food_pattern_average',
  },
  prose:
    'For ages 4–6 years there is no EPA/DHA AI, while the adult seafood-pattern special requirement cites about 250 mg/day combined EPA+DHA as a food-pattern average.',
} as const;
