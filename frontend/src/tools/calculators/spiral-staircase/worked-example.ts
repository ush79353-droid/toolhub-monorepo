/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Spiral stairs for a 144 in rise',
  inputs: {
    insideDiameterCm: 15,
    outsideDiameterCm: 150,
    rotationDeg: 360,
    totalRiseCm: 365.76,
    maxRiserCm: 24.13,
  },
  outputs: {
    steps: 16,
    treads: 15,
    actualRiserCm: 22.86,
    treadAngleDeg: 24,
    treadLengthCm: 67.5,
    headroomClearanceCm: 342.9,
  },
  prose:
    'A spiral stair with 15 cm inside and 150 cm outside diameters, 360° rotation, 365.76 cm total rise, and 24.13 cm max riser needs 16 steps and 15 treads at 22.86 cm rise and 24° tread angle, with about 342.9 cm headroom clearance.',
} as const;
