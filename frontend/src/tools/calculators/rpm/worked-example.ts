/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3000 engine RPM, ratio 4, 26 in tire',
  inputs: {
    engineRPM: '3000',
    drivetrainRatio: '4',
    wheelRPM: '',
    tireDiameter: '26',
    tireDiameterUnit: 'in' as const,
    vehicleSpeed: '',
    vehicleSpeedUnit: 'km/h' as const,
    showGearSplit: false,
    gearboxRatio: '1',
    finalDriveRatio: '4',
    showExtras: false,
  },
  outputs: {
    engineRPM: 3000,
    drivetrainRatio: 4,
    wheelRPM: 750,
    tireDiameterMeters: 0.6604,
    tireDiameterDisplay: 26,
    vehicleSpeedMps: 25.933847355383744,
    vehicleSpeedDisplay: 93.36185047938147,
    engineRPMDisplay: '3,000 rpm',
    drivetrainRatioDisplay: '4 : 1',
    wheelRPMDisplay: '750 rpm',
    tireDiameterFormatted: '26 in',
    vehicleSpeedFormatted: '93.36 km/h',
    circumferenceIn: 81.68140899333463,
    circumferenceM: 2.0747077884306995,
    wheelRotationsPerMile: 775.6967072540375,
    engineRps: 50,
    insufficient: false,
    inconsistent: false,
  },
  prose:
    'At 3,000 engine RPM with a 4:1 drivetrain ratio and a 26 in tire, wheel speed is 750 rpm and vehicle speed is about 93.36 km/h.',
} as const;
