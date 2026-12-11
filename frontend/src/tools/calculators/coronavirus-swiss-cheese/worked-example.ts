/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Default inputs with no protection layers active',
  inputs: {
    meMask: 'no' as const,
    meHands: 'no' as const,
    meEyes: 'no' as const,
    otherMask: 'no' as const,
    otherHands: 'no' as const,
    distance: 'under6ft' as const,
  },
  outputs: {
    activeLayerCount: 0,
    inactiveLayerCount: 6,
    headline: 'Your risk of getting infected is not reduced in any way. ❌',
  },
  prose:
    'With all layers set to No and distance under 6 ft, 0 of 6 Swiss-cheese protection layers are active, so risk is not reduced in any way.',
} as const;
