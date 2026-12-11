/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Sitting desk height for 170 cm stature',
  inputs: {
    statureCm: 170,
    position: 'sitting' as const,
    keyboardThicknessCm: 2,
    seatedElbowCm: null,
    standingElbowCm: null,
    chairSeatCm: null,
    lowerLegCm: null,
    seatedEyeCm: null,
    standingEyeCm: null,
    deskFit: null,
  },
  outputs: {
    chairMid: 42.5,
    deskMid: 69.4,
    monitorTopMid: 118,
    elbowFloorMid: 71.4,
    eyeFloorMid: 119,
    explanation:
      'Sitting setup midpoints — desk 69.4 cm, chair 42.5 cm, monitor top ~118 cm.',
  },
  prose:
    'For a 170 cm person sitting with a 2 cm keyboard, estimated midpoints are desk 69.4 cm, chair 42.5 cm, elbow floor 71.4 cm, and monitor top about 118 cm.',
} as const;
