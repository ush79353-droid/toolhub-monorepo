/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '300 hp crank at 85% drivetrain efficiency',
  inputs: {
    mode: 'engine-to-wheel' as const,
    efficiencyMode: 'overall' as const,
    enginePower: 300,
    powerUnit: 'hp' as const,
    overallEfficiencyPercent: 85,
    includePropellerShaft: false,
  },
  outputs: {
    engineHorsepowerHp: 300,
    wheelHorsepowerHp: 255,
    overallEfficiencyPercent: 85,
    drivetrainLossHorsepower: 45,
    wheelDisplay: '255 hp',
    engineDisplay: '300 hp',
  },
  prose:
    'At 300 hp crank and 85% overall drivetrain efficiency, estimated wheel horsepower is 255 hp with about 45 hp loss.',
} as const;