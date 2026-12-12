/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Slab rebar mesh takeoff',
  inputs: {
    lengthM: 6,
    widthM: 4,
    spacingM: 0.4,
    edgeM: 0.08,
    pricePerMPkr: 2,
    stockLengthM: 6,
    priceEachPkr: null,
  },
  outputs: {
    gridLengthM: 5.84,
    gridWidthM: 3.84,
    barsAlongLength: 16,
    barsAlongWidth: 11,
    totalLengthM: 125.68,
    pieces: 21,
    priceEachPkr: 12,
    totalCostPkr: 252,
  },
  prose:
    'A 6×4 m slab with 0.4 m spacing and 0.08 m edge needs 125.68 m of rebar (21 pieces) at a total cost of 252 PKR.',
} as const;
