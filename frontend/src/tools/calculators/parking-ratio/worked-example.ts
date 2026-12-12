/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '25 spots on 5,000 m²',
  inputs: {
    rentableArea: 5000,
    parkingSpots: 25,
    areaUnit: 'm2' as const,
  },
  outputs: {
    ratioPerThousand: 5,
    formattedRatio: '5',
    areaUnit: 'm2' as const,
  },
  prose:
    'With 25 parking spots on 5,000 m² of rentable area, the parking ratio is 5 spots per 1,000 m².',
} as const;
