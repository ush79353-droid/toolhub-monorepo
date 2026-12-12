/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Straight binding for a 60×80 in quilt',
  inputs: {
    quiltWidthIn: 60,
    quiltLengthIn: 80,
    stripWidthIn: 2.5,
    fabricWidthIn: 42,
    bindingType: 'straight' as const,
    additionalAllowanceIn: 12,
    joiningLossIn: 2.5,
    biasCuttingMethod: 'continuous' as const,
    purchaseIncrement: 'exact' as const,
  },
  outputs: {
    perimeterIn: 280,
    requiredBindingLengthIn: 292,
    numberOfStrips: 8,
    assembledLengthIn: 318.5,
    fabricLengthIn: 20,
    fabricYardageYd: 0.5555555555555556,
    purchaseYardageYd: 0.5555555555555556,
  },
  prose:
    'A 60×80 in quilt needs 292 in of straight binding (280 in perimeter plus 12 in allowance), which takes 8 strips of 2.5 in on 42-in fabric — about 0.56 yd.',
} as const;
