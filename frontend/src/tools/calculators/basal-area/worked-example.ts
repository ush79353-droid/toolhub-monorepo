/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Basal area for a 40 cm DBH tree',
  inputs: {
    dbhCm: 40,
    treeCount: 1,
  },
  outputs: {
    perTreeM2: 0.12566371,
    totalM2: 0.12566371,
    treeCount: 1,
  },
  prose:
    'A tree with DBH 40 cm has a basal area of 0.12566371 m².',
} as const;
