/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ASTM E11 No. 100 sieve opening',
  inputs: {
    mode: 'standard' as const,
    sieveDesignation: '100',
    meshCount: null,
    wireDiameter: null,
    wireUnit: 'mm' as const,
    reverseUm: null,
  },
  outputs: {
    mode: 'standard' as const,
    sieveLabel: 'No. 100',
    openingUm: 150,
    openingMm: 0.15,
  },
  prose:
    'An ASTM E11 No. 100 sieve has a nominal opening of 150 µm (0.15 mm).',
} as const;
