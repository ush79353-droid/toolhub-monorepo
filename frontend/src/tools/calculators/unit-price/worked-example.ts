/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Compare 1 kg at 500 vs 1.5 kg at 690',
  inputs: {
    kind: 'weight' as const,
    optionAQuantity: '1',
    optionAUnit: 'kg' as const,
    optionAPrice: '500',
    optionBQuantity: '1500',
    optionBUnit: 'g' as const,
    optionBPrice: '690',
  },
  outputs: {
    cheaper: 'B' as const,
    pricePerReferenceA: 500,
    pricePerReferenceB: 460,
    absoluteDiff: 40,
    percentSavings: 8,
  },
  prose:
    'Brand A costs 500 per kg versus Brand B at 460 per kg (1500 g for 690), so B is cheaper by 40 per kg (8% savings).',
} as const;