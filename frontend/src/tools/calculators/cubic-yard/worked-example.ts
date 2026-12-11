/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '20×3×0.25 ft box yardage',
  inputs: {
    shape: 'box' as const,
    lengthFt: 20,
    widthFt: 3,
    heightFt: 0.25,
    pricePerYd3Pkr: 1000,
  },
  outputs: {
    volumeYd3: 0.555556,
    totalPricePkr: 555.56,
    interpretation: '0.5556 cu yd (Box).',
  },
  prose:
    'A box 20 ft × 3 ft × 0.25 ft is 0.555556 yd³; at PKR 1000/yd³ the cost is PKR 555.56.',
} as const;
