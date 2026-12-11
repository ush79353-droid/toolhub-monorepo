/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'AC sizing for 18 m² bedroom with 3 m ceiling',
  inputs: {
    size: 18,
    sizeUnit: 'sqm',
    ceilingHeight: 3,
    ceilingUnit: 'm',
    people: 2,
    roomType: 'bedroom',
    insulation: 'average',
    sunExposure: 'average',
    climate: 'moderate',
  },
  outputs: {
    areaSqFt: 193.75,
    ceilingFt: 9.84,
    people: 2,
    roomType: 'bedroom',
    insulation: 'average',
    sunExposure: 'average',
    climate: 'moderate',
    baseBtu: 3875,
    heightFactor: 1.23,
    adjustedBaseBtu: 4767,
    occupancyBtu: 0,
    insulationFactor: 1,
    sunFactor: 1,
    climateFactor: 1,
    roomTypeFactor: 1,
    rawBtu: 4767,
    estimatedBtuPerHour: 5000,
    summaryText: 'Estimated cooling capacity: 5,000 BTU/hr',
    explanation:
      '≈ 5,000 BTU/hr for 194 sq ft, 2 occupant(s), bedroom room.',
  },
  prose:
    'An 18 m² bedroom with a 3 m ceiling, 2 people, and average insulation/sun/climate needs about 5,000 BTU/hr of cooling capacity.',
} as const;
