/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Half-circle gambrel 22.5° / 67.5° on 20×40 m',
  inputs: {
    lengthM: 40,
    widthM: 20,
    upperAngleDeg: 22.5,
  },
  outputs: {
    heightM: 10,
    lowerAngleDeg: 67.5,
    upperRunM: 7.071068,
    upperRiseM: 2.928932,
    lowerRunM: 2.928932,
    lowerRiseM: 7.071068,
    upperRafterM: 7.653669,
    lowerRafterM: 7.653669,
    totalAreaM2: 1224.587,
    atticVolumeM3: 5656.8542,
    interpretation: 'Half-circle: At≈1224.59 m², V≈5656.85 m³.',
  },
  prose:
    'A half-circle gambrel on a 40 m by 20 m building with a 22.5° upper angle has height 10 m, total area 1224.587 m², and attic volume 5656.8542 m³.',
} as const;
