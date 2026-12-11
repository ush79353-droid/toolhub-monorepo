/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Birdsmouth cut at 25° with 4 in seat',
  inputs: {
    buildingWidthM: 10,
    ridgeThicknessM: 0.025,
    angleDeg: 25,
    seatCutM: 0.1016,
    overhangM: 0.5,
  },
  outputs: {
    thetaDeg: 25,
    pitchPercent: 46.6308,
    pitchX12: 5.5957,
    runXM: 4.9875,
    riseYM: 2.325709,
    segmentLengthM: 5.503097,
    rafterLengthM: 6.054786,
    heelCutCm: 4.7377,
    minRafterDepthCm: 17.1752,
    minRidgeDepthCm: 18.9507,
    heightAbovePlateCm: 14.2131,
  },
  prose:
    'A 10 m wide building with 0.025 m ridge thickness, 25° pitch, 0.1016 m seat cut, and 0.5 m overhang yields run 4.9875 m, rise 2.325709 m, rafter length 6.054786 m, and heel cut 4.7377 cm.',
} as const;
