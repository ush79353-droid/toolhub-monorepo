/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 vehicles in 10 min on 2 km with 20 on segment',
  inputs: {
    passingVehicles: 100,
    observationTime: 10,
    observationTimeUnit: 'min' as const,
    segmentVehicles: 20,
    roadLength: 2,
    roadLengthUnit: 'km' as const,
    flowUnit: 'vehicles/h' as const,
    densityUnit: 'vehicles/km' as const,
    speedUnit: 'km/h' as const,
    headwayUnit: 's' as const,
  },
  outputs: {
    trafficFlowVehiclesPerHour: 600,
    trafficDensityVehiclesPerKm: 10,
    averageSpeedKmPerHour: 60,
    headwaySeconds: 6,
    spacingMeters: 100,
    flowDisplay: '600 vehicles/h',
    densityDisplay: '10 vehicles/km',
    speedDisplay: '60 km/h',
    headwayDisplay: '6 s',
    spacingDisplay: '100 m',
  },
  prose:
    'With 100 vehicles passing in 10 minutes and 20 vehicles on a 2 km segment, flow is 600 vehicles/h, density 10 vehicles/km, average speed 60 km/h, headway 6 s, and spacing 100 m.',
} as const;
