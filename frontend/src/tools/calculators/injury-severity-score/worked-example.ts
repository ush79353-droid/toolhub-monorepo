/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ISS from three highest AIS region scores',
  inputs: {
    headNeck: 4,
    face: 3,
    chest: 2,
    abdomen: 1,
    extremities: 0,
    external: 0,
  },
  outputs: {
    iss: 29,
    topThree: [4, 3, 2],
    maxAis: 4,
  },
  prose:
    'With AIS scores head/neck 4, face 3, chest 2, abdomen 1, and no extremity or external injury, the three highest squares sum to an Injury Severity Score of 29.',
} as const;
