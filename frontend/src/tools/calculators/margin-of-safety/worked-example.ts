/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Sales above breakeven with unit price',
  inputs: {
    currentSales: 100000,
    breakevenSales: 70000,
    sellingPricePerUnit: 50,
  },
  outputs: {
    marginOfSafety: 30000,
    marginOfSafetyRatio: 0.3,
    marginOfSafetyPercent: 30,
    marginOfSafetyUnits: 600,
  },
  prose:
    'Current sales of 100000 against breakeven sales of 70000 leave a margin of safety of 30000 (ratio 0.3, 30%, or 600 units at 50 per unit).',
} as const;
