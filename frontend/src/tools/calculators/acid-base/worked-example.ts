/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Anion gap from Na, Cl, and HCO₃',
  inputs: {
    sodiumText: '140',
    chlorideText: '104',
    bicarbonateText: '24',
  },
  outputs: {
    anionGap: 12,
    formattedAnionGap: '12.0',
  },
  prose:
    'With Na⁺ 140, Cl⁻ 104, and HCO₃⁻ 24 mEq/L, the anion gap is 12.0 mEq/L.',
} as const;
