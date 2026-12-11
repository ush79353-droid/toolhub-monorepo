/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Alberta GST on $100',
  inputs: {
    province: 'AB' as const,
    amountBeforeTax: 100,
  },
  outputs: {
    provinceName: 'Alberta',
    totalTax: 5,
    amountAfterTax: 105,
    gstAmount: 5,
    gstRate: 0.05,
  },
  prose:
    'In Alberta, a $100 purchase before tax incurs $5 GST (5%), for a total of $105 after tax.',
} as const;
