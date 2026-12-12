/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '40 ft roof at 24 in OC truss count',
  inputs: {
    goal: 'trussCount' as const,
    roofLengthM: 12.192,
    spacingM: 0.6096,
    trussPrice: 100,
  },
  outputs: {
    trussCount: 21,
    materialCost: 2100,
    installCost: null,
    totalCost: 2100,
    interpretation: '21 trusses at 0.61 m OC.',
  },
  prose:
    'A 12.192 m (40 ft) roof with 0.6096 m (24 in) on-center spacing needs 21 trusses; at $100 each the material cost is $2,100.',
} as const;
