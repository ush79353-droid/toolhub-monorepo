/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Baby setup costs across five categories',
  inputs: {
    childrenCount: 1 as const,
    displayCurrency: 'USD',
    rates: { USD: 1, EUR: 0.9, GBP: 0.8 },
    ratesAvailable: true,
    expenses: {
      'cot-mattress': { amount: '500', currency: 'USD' as const },
      'nursing-bras': { amount: '250', currency: 'USD' as const },
      bathtub: { amount: '100', currency: 'USD' as const },
      'car-seats': { amount: '600', currency: 'USD' as const },
      pacifier: { amount: '50', currency: 'USD' as const },
    },
  },
  outputs: {
    nurseryTotal: 500,
    feedingTotal: 250,
    bathTotal: 100,
    transportationTotal: 600,
    otherTotal: 50,
    grandTotal: 1500,
  },
  prose:
    'With nursery 500, feeding 250, bath 100, transportation 600, and other 50 USD, the grand total is 1,500 USD.',
} as const;
