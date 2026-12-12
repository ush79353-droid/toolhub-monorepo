/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1.5 m three-ball snowman from a 5×5 m yard',
  inputs: {
    mode: 'build' as const,
    densityKgM3: 110,
    depthM: 0.2,
    areaM2: 25,
    ballCount: 3 as const,
    ratioParts: [3, 5, 8] as const,
    ratioLabel: '3:5:8',
    driveDim: 'height' as const,
    driveMeters: 1.5,
    liftThresholdKg: 25,
    ambientC: -2,
    sun: 'low' as const,
    wind: 'calm' as const,
  },
  outputs: {
    heightM: 1.5,
    diametersM: [0.75, 0.46875, 0.28125] as const,
    totalVolumeM3: 0.2864709121376435,
    totalMassKg: 31.511800335140784,
    availableVolumeM3: 5,
    requiredVolumeM3: 0.2864709121376435,
    snowEnough: true,
    leftoverVolumeM3: 4.713529087862357,
    largestMassKg: 24.298255680108557,
    survivalBand: 'longer',
  },
  prose:
    'A 1.5 m three-ball snowman (3:5:8) built from 20 cm of snow over 25 m² needs about 0.2865 m³ of snow (~31.51 kg) and leaves roughly 4.71 m³ unused under calm −2°C conditions.',
} as const;
