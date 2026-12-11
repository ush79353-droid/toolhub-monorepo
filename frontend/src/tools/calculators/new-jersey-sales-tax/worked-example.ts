/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$100 purchase in ZIP 07102',
  inputs: {
    purchaseAmount: 100,
    zipCode: '07102',
  },
  outputs: {
    taxRatePercent: 6.625,
    salesTax: 6.63,
    totalAmount: 106.63,
    formattedSalesTax: '6.63',
    formattedTotalAmount: '106.63',
  },
  prose:
    'A $100 taxable purchase in New Jersey ZIP 07102 at the 6.625% statewide rate has $6.63 sales tax and a $106.63 total.',
} as const;
