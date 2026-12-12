/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '300 hp RWD automatic on dry pavement',
  inputs: {
    enginePower: 300,
    powerUnit: 'hp' as const,
    vehicleWeight: 3500,
    weightUnit: 'lb' as const,
    drivetrain: 'rwd' as const,
    transmission: 'automatic' as const,
    tireCategory: 'standard' as const,
    roadSurface: 'dry' as const,
    roadGradientPercent: 0,
    launchQuality: 'normal' as const,
    drivetrainEfficiencyPercent: 85,
    shiftDelaySeconds: 0.15,
    driverCargoWeight: 0,
    dragCoefficient: 0.31,
    frontalAreaSqM: 2.2,
    rollingResistanceCoeff: 0.012,
  },
  outputs: {
    timeTo60Mph: 5.98,
    timeTo100Kmh: 6.25,
    distanceTo60MphFeet: 273.3,
    distanceTo100KmhFeet: 297.4,
    wheelHorsepower: 255,
    powerToWeightHpPerTon: 171.4,
    powerToWeightLbPerHp: 11.7,
    averageAcceleration60MphG: 0.46,
    peakAccelerationG: 0.49,
  },
  prose:
    'A 300 hp, 3,500 lb RWD automatic on dry pavement reaches 60 mph in 5.98 s and 100 km/h in 6.25 s, over 273.3 ft to 60 mph.',
} as const;