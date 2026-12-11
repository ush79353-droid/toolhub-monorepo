/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult male free water deficit',
  inputs: {
    category: 'adult_male' as const,
    weightText: '70',
    weightUnit: 'kg' as const,
    sodiumText: '147',
    desiredSodiumText: '140',
    resultUnit: 'L' as const,
  },
  outputs: {
    tbwFraction: 0.6,
    weightKg: 70,
    tbwL: 42,
    sodiumMeqL: 147,
    desiredMeqL: 140,
    deficitL: 2.100000000000002,
    deficitDisplay: 2.1,
    formattedDeficit: '2.1',
  },
  prose:
    'A 70 kg adult male with measured sodium 147 mEq/L and desired sodium 140 mEq/L has an estimated free water deficit of 2.1 L (TBW ≈ 42 L).',
} as const;
