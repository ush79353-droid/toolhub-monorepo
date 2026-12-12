/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5 m × 2 m rectangle area',
  inputs: {
    shape: 'rectangle' as const,
    sideAM: 5,
    sideBM: 2,
  },
  outputs: {
    areaM2: 10,
    interpretation: 'Area 10 m².',
    sourceNote:
      'Omni Square Meter: rectangle A×B; circle πr²; triangle bh/2; regular pentagon/hexagon/octagon side formulas.',
    disclaimer:
      'Educational area estimate. Confirm measurements on site before ordering materials.',
  },
  prose:
    'A 5 m by 2 m rectangle has an area of 10 m².',
} as const;
