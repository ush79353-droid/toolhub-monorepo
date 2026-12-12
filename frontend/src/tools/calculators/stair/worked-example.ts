/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '18-riser stair, 3500 mm rise × 4200 mm run',
  inputs: {
    runMode: 'total-run' as const,
    totalRunMm: 4200,
    totalRiseMm: 3500,
    riseMode: 'fixed-steps' as const,
    fixedSteps: 18,
    treadMode: 'no-tread' as const,
    headroomMode: 'none' as const,
    mountMode: 'standard' as const,
    displayUnit: 'cm' as const,
  },
  outputs: {
    panel: 'comprehensive' as const,
    riserCount: 18,
    treadCount: 17,
    individualRiseMm: 194.44444444444446,
    individualRunMm: 247.05882352941177,
    totalRiseMm: 3500,
    totalRunMm: 4200,
    stringerLengthMm: 5467.174773134658,
    angleDegrees: 39.8055710922652,
    summaryText: '18 risers · 39.81° · standard mount · stringer 546.7 cm',
  },
  prose:
    'A 3500 mm rise and 4200 mm run with 18 fixed steps yields 17 treads, a 5467.174773134658 mm stringer, and a 39.8055710922652° angle.',
} as const;
