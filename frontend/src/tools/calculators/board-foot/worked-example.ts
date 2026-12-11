/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Five 1.25×10×8 ft boards at 4.15 PKR/BF',
  inputs: {
    boardCount: 5,
    thicknessIn: 1.25,
    widthIn: 10,
    lengthIn: 96,
    pricePerBfPkr: 4.15,
  },
  outputs: {
    boardFeetPerBoard: 8.333333,
    totalBoardFeet: 41.666667,
    totalCostPkr: 172.92,
  },
  prose:
    'Five boards at 1.25 in × 10 in × 8 ft (96 in) yield 41.666667 total board feet (8.333333 BF each); at 4.15 PKR per BF the cost is 172.92 PKR.',
} as const;
