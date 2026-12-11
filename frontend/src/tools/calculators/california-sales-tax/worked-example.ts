/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Sacramento CDTFA sample rate on $100',
  inputs: {
    purchaseAmount: 100,
    rateFraction: 0.0875,
    streetAddress: '450 N St',
    city: 'Sacramento',
    zipCode: '95814',
    jurisdiction: 'SACRAMENTO',
    county: 'SACRAMENTO',
    tac: '340607050000',
    formattedAddress: '450 N St, Sacramento, CA 95814',
    lookedUpAt: '2026-11-20T00:00:00.000Z',
  },
  outputs: {
    kind: 'success',
    taxRatePercent: 8.75,
    salesTax: 8.75,
    totalAmount: 108.75,
    formattedTaxRatePercent: '8.75',
    formattedSalesTax: '8.75',
    formattedTotalAmount: '108.75',
  },
  prose:
    'A $100 purchase at 450 N St, Sacramento, CA 95814 with a combined CDTFA rate of 8.75% has estimated sales tax of $8.75 and a total of $108.75.',
} as const;
