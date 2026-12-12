/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Criss-cross lace for 6 eyelet pairs',
  inputs: {
    pattern: 'criss-cross' as const,
    eyeletPairs: 6,
    horizontalMm: 50,
    verticalMm: 20,
    freeEndMm: 300,
  },
  outputs: {
    lacingPathMm: 588.5164807134504,
    totalLengthMm: 888.5164807134504,
    diagonalMm: 53.85164807134504,
    recommendedStandardCm: 90,
    recommendedStandardMm: 900,
  },
  prose:
    'With criss-cross lacing, 6 eyelet pairs, 50 mm horizontal spacing, 20 mm vertical spacing, and 300 mm free ends, total lace length is about 888.52 mm (recommend a 90 cm standard lace).',
} as const;
