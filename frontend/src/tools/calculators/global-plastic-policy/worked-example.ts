/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Global ban policy cuts plastic waste 60%',
  inputs: {
    regionId: 'global',
    policyId: 'ban',
    customCutPercent: '',
    useCustom: false,
  },
  outputs: {
    wasteGeneratedMt: 569.4,
    wasteCutMt: 341.6,
    wasteAfterMt: 227.8,
    baselineCo2Mt: 427.1,
    co2AvoidedMt: 256.2,
    oceanTonnesAvoided: 3660000,
  },
  prose:
    'A global ban policy applied to 569.4 Mt waste/year cuts ≈ 341.6 Mt (→ 227.8 Mt), avoids ≈ 256.2 Mt CO₂, and avoids ≈ 3,660,000 t of ocean plastics.',
} as const;
