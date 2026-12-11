/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Zone 5 furnace capacity for 1500 ft²',
  inputs: {
    climateZone: 5 as const,
    floorAreaM2: 139.35455999999638,
    insulation: 'heavy' as const,
    sunlight: 'sunny' as const,
    efficiencyPercent: 90,
  },
  outputs: {
    minCapacityBtuH: 60142.5,
    maxCapacityBtuH: 76545,
    interpretation: 'Furnace capacity 60142–76545 BTU/h (Zone 5).',
  },
  prose:
    'A Zone 5 home of 139.35455999999638 m² (1500 ft²) with heavy insulation, sunny exposure, and 90% efficiency needs about 60142.5–76545 BTU/h furnace capacity.',
} as const;
