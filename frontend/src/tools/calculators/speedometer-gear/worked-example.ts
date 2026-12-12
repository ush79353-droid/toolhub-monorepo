/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '30 in tire · 3.73 axle · 8 driving teeth',
  inputs: {
    tireDiameter: '30',
    tireDiameterUnit: 'in' as const,
    axleRatio: '3.73',
    tireRevolutions: '',
    tireRevolutionUnit: 'rev/mi' as const,
    drivingGearTeeth: '8',
    calibrationRevolutionsPerMile: '1000',
    useManualRevolutions: false,
    showAdvanced: false,
  },
  parsed: {
    tireDiameter: 30,
    axleRatio: 3.73,
    tireRevolutions: null,
    drivingGearTeeth: 8,
    calibration: 1000,
  },
  outputs: {
    tireRevolutionsPerMile: 672.2666666666667,
    speedometerGearRatio: 2.5075546666666666,
    theoreticalDrivenGearTeeth: 20.060437333333333,
    recommendedDrivenGearTeeth: 20,
    gearToothDeviationPercent: -0.3012762500093025,
    tireRevolutionsPerMileDisplay: '672.27 rev/mi',
    recommendedTeethDisplay: '20 teeth',
  },
  prose:
    'With a 30 in tire, 3.73 axle ratio, and 8-tooth driving gear (C=1000), tire revs are about 672.27 rev/mi and the recommended driven gear is 20 teeth.',
} as const;
