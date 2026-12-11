/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Bedroom 200 ft² recommended capacity',
  inputs: {
    mode: 'purchase' as const,
    areaSqFt: 200,
    ceilingFt: 8,
    occupants: 2,
    roomType: 'bedroom' as const,
    sunlight: 'normal' as const,
    currentCapacityBtu: null,
  },
  outputs: {
    recommendedBtuPerHour: 6000,
    recommendedWatts: 1758,
    formattedBtu: '6,000 BTU/h',
    formattedWatts: '1,758 W',
  },
  prose:
    'A 200 ft² bedroom with an 8 ft ceiling and 2 occupants recommends about 6,000 BTU/h (1,758 W).',
} as const;
