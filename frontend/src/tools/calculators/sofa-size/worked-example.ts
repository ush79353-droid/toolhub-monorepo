/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3-seater sofa in a 5×4 m room',
  inputs: {
    unit: 'cm' as const,
    sofaType: 'three_seater' as const,
    config: 'straight' as const,
    overallWidthM: 2.2,
    overallDepthM: 0.9,
    overallHeightM: 0.85,
    seatHeightM: 0.45,
    seatDepthM: 0.55,
    armLeftM: 0.15,
    armRightM: 0.15,
    seats: 3,
    personWidthM: 0.6,
    isLShape: false,
    roomLengthM: 5,
    roomWidthM: 4,
    roomHeightM: 2.5,
    wallClearanceM: 0.3,
    otherFurnitureM2: 0,
  },
  outputs: {
    usableSeatWidthM: 1.9000000000000004,
    seatPerPersonM: 0.6333333333333334,
    estimatedSeats: 3,
    footprintM2: 1.9800000000000002,
    roomAreaM2: 20,
    coveragePercent: 9.9,
    roomFitBest: 'A' as const,
    clearanceA: 2.2,
    clearanceB: 1.1999999999999997,
  },
  prose:
    'A 220×90 cm straight 3-seater (15 cm arms each side) has 1.9 m usable seat width and a 1.98 m² footprint; in a 5×4 m room that is about 9.9% coverage and fits comfortably.',
} as const;
