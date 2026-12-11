/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 kilogram to ounces',
  inputs: {
    source: 'kg' as const,
    kg: 1,
    oz: null,
    troyOz: null,
    lbPart: null,
    ozPart: null,
    moreUnit: 'lb' as const,
    moreValue: null,
  },
  outputs: {
    source: 'kg',
    kg: 1,
    oz: 35.27396194958041,
    troyOz: 32.15074656862798,
    lbPart: 2,
    ozPart: 3.2739619495804106,
    moreUnit: 'lb',
    moreValue: 2.2046226218487757,
    explanation: '1 kg × 35.27396194958041 = 35.27396194958 oz',
  },
  prose:
    '1 kg equals 35.27396194958041 oz (2 lb 3.2739619495804106 oz), or 32.15074656862798 troy ounces.',
} as const;
