/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Add 20% VAT to a $100 net price',
  inputs: {
    netPrice: 100,
    vatRatePercent: 20,
    currency: 'USD' as const,
  },
  outputs: {
    netPrice: 100,
    vatAmount: 20,
    grossPrice: 120,
    formattedNetPrice: '100.00',
    formattedVatAmount: '20.00',
    formattedGrossPrice: '120.00',
  },
  prose:
    'A net price of $100 with 20% VAT adds $20 tax for a gross price of $120.',
} as const;