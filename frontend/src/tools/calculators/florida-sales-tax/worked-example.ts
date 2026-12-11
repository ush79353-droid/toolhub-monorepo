/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Miami-Dade $100 purchase',
  inputs: {
    purchaseAmount: 100,
    zipCode: '33101',
    countyName: '',
  },
  outputs: {
    status: 'resolved' as const,
    countyName: 'Miami-Dade',
    stateTax: 6,
    countySurtax: 1,
    totalTax: 7,
    totalAmount: 107,
    formattedStateTax: '6.00',
    formattedCountySurtax: '1.00',
    formattedTotalTax: '7.00',
    formattedTotalAmount: '107.00',
  },
  prose:
    'A $100 purchase in ZIP 33101 (Miami-Dade) has $6.00 state tax and $1.00 county surtax, for $7.00 total tax and $107.00 with tax.',
} as const;
