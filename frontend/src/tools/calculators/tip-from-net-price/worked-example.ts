/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Net $50 with 20% tax and 15% tip',
  inputs: {
    netPrice: 50,
    taxPercent: 20,
    tipPercent: 15,
    currency: 'USD' as const,
  },
  outputs: {
    grossPrice: 60,
    tipAmount: 7.5,
    total: 67.5,
    grossFormatted: '$60.00',
    tipFormatted: '$7.50',
    totalFormatted: '$67.50',
  },
  prose:
    'On a $50.00 net price with 20% tax and a 15% tip on net, gross is $60.00, tip is $7.50, and the total is $67.50.',
} as const;
