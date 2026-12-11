/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rectangle carpet area and cost',
  inputs: {
    shape: 'rectangle' as const,
    lengthM: 4,
    widthM: 3,
    pricePerArea: 500,
    priceAreaUnit: 'm2' as const,
    displayAreaUnit: 'm2' as const,
  },
  outputs: {
    areaM2: 12,
    areaDisplay: 12,
    areaUnit: 'm2',
    pricePerM2: 500,
    cost: 6000,
    interpretation: 'Carpet area 12.000 m²; cost PKR 6000.00.',
  },
  prose:
    'A 4 m × 3 m rectangular carpet is 12 m²; at 500 per m² the cost is 6000.',
} as const;
