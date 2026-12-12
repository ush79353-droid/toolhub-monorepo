/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult female sodium deficit (Omni FAQ)',
  inputs: {
    category: 'adult_female' as const,
    weightText: '55',
    weightUnit: 'kg' as const,
    sodiumText: '125',
    desiredSodiumText: '140',
  },
  outputs: {
    tbwFraction: 0.5,
    weightKg: 55,
    tbwL: 27.5,
    sodiumMeqL: 125,
    desiredMeqL: 140,
    deficitMmol: 412.5,
    formattedDeficit: '412.5',
  },
  prose:
    'A 55 kg adult woman with serum sodium 125 mEq/L and desired sodium 140 mEq/L has an estimated sodium deficit of 412.5 mmol (TBW 27.5 L).',
} as const;
