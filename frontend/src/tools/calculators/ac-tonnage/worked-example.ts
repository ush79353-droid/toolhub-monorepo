/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Quick kitchen AC tonnage estimate',
  inputs: {
    method: 'quick' as const,
    areaSqFt: 200,
    ceilingFt: 8,
    occupants: 3,
    roomType: 'kitchen' as const,
    sunlight: 'sunny' as const,
    insulation: 'average' as const,
    windows: 0,
    exteriorDoors: 0,
  },
  outputs: {
    coolingBtuPerHour: 11660,
    tonnageTons: 0.97,
    formattedTons: '0.97',
  },
  prose:
    'A 200 sq ft kitchen with 8 ft ceilings, 3 occupants, and sunny exposure needs about 11,660 BTU/h, or 0.97 tons of cooling.',
} as const;
