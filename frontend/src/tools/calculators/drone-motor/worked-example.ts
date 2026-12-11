/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Quadcopter thrust at 2:1 ratio',
  inputs: {
    droneG: 500,
    batteryG: 150,
    equipmentG: 50,
    thrustRatio: 2,
    motorCount: 4,
    totalUnit: 'g' as const,
    thrustUnit: 'g' as const,
  },
  outputs: {
    totalWeightG: 700,
    totalThrustG: 1400,
    thrustPerMotorG: 350,
    thrustRatio: 2,
    motorCount: 4,
    displayTotalWeight: '700 g',
    displayTotalThrust: '1400 g',
    displayThrustPerMotor: '350 g',
    displayRatio: '2:1',
  },
  prose:
    'A 500 g airframe plus 150 g battery and 50 g gear (700 g total) at a 2:1 thrust ratio needs 1400 g total thrust, or 350 g per motor on a quadcopter.',
} as const;
