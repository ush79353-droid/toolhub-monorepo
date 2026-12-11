/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hourly clean with windows extra and fixed discount',
  inputs: {
    mode: 'hourly' as const,
    hourlyRate: '200',
    hours: '1',
    cleaners: '1',
    rateType: 'per-cleaner' as const,
    extrasQuantity: 4,
    extrasUnitPrice: 10,
    materialsCost: '10',
    travelFee: '15',
    discountType: 'fixed' as const,
    discountValue: '20',
    taxPercent: '0',
  },
  outputs: {
    baseCost: 200,
    extrasCost: 40,
    suppliesCost: 10,
    additionalFees: 15,
    subtotal: 265,
    discountAmount: 20,
    finalCost: 245,
  },
  prose:
    'A 1-hour clean at 200 per cleaner with 40 in window extras, 10 materials, and 15 travel, minus a 20 fixed discount, costs 245.',
} as const;
