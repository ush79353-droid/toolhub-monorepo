/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '30 mg oral morphine equianalgesic comparison',
  inputs: {
    sourceId: 'morphine_oral' as const,
    sourceAmount: 30,
    sourceUnit: 'mg' as const,
    crossTolerancePercent: 0,
  },
  outputs: {
    oralMorphineEquivalentMg: 30,
    morphine_sc: 15,
    oxycodone_oral: 20,
    alfentanil_sc: 1,
  },
  prose:
    '30 mg oral morphine is about 30 mg oral morphine equivalent (before ICT), ≈15 mg morphine SC, ≈20 mg oral oxycodone, and ≈1 mg alfentanil SC at 0% incomplete cross-tolerance.',
} as const;
