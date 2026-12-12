/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '120×120 ft rectangle at 2 PKR/yd²',
  inputs: {
    length: 120,
    lengthUnit: 'ft' as const,
    width: 120,
    widthUnit: 'ft' as const,
    pricePerYd2: 2,
  },
  outputs: {
    areaM2: 1337.803776,
    yardageYd2: 1600,
    estimatedPricePkr: 3200,
    interpretation: '1600 yd² · 3200 PKR.',
    sourceNote:
      'Omni square yards: convert dimensions to metres, area = L×W, yd² = m² / 0.83612736.',
    disclaimer:
      'Educational rectangle yardage estimate. Not a multi-shape area tool.',
  },
  prose:
    'A 120×120 ft rectangle is 1600 yd² and costs 3200 PKR at 2 PKR/yd².',
} as const;
