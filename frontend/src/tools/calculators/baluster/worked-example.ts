/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '20 ft railing with 5 posts and 3 in spacing',
  inputs: {
    railingLength: 20,
    railingUnit: 'ft' as const,
    postCount: 5,
    postWidth: 2,
    postUnit: 'in' as const,
    balusterWidth: 2,
    balusterUnit: 'in' as const,
    spacing: 3,
    spacingUnit: 'in' as const,
  },
  outputs: {
    clearLengthM: 5.842,
    unitPitchM: 0.127,
    balustersNeeded: 46,
    spacingWarning: null,
  },
  prose:
    'A 20 ft railing with 5 posts each 2 in wide, 2 in balusters, and 3 in spacing needs 46 balusters.',
} as const;
