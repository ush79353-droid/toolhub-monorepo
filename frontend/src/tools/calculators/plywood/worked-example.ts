/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8×3 m area with 130×20 cm sheets',
  inputs: {
    areaM2: 24,
    sheetLengthCm: 130,
    sheetWidthCm: 20,
    wastePercent: 10,
    pricePerM2: 10,
  },
  outputs: {
    sheetAreaM2: 0.26,
    sheets: 102,
    purchasedAreaM2: 26.52,
    costWholeSheets: 265.2,
    costAreaBased: 264,
  },
  prose:
    'Covering 24 m² with 130×20 cm sheets and 10% waste needs 102 sheets (26.52 m² purchased); at 10 per m² that is 265.2 by whole sheets or 264 by area.',
} as const;
