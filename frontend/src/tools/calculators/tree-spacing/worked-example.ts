/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '30 m by 30 m plot at 10 m spacing',
  inputs: {
    lengthM: '30',
    widthM: '30',
    speciesId: 'custom',
    spacingM: '10',
  },
  outputs: {
    areaM2: 900,
    areaAcres: 0.222395,
    spacingM: 10,
    treePopulation: 9,
    interpretation:
      'About 9 trees on a square grid at 10 m spacing (0.2224 acres).',
  },
  prose:
    'A 30 m by 30 m plot (900 m², about 0.2224 acres) planted on a 10 m square grid holds 9 trees.',
} as const;
