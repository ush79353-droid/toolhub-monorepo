/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Standard tip $55 at 15%',
  inputs: {
    price: '55',
    tipPercent: '15',
    currency: 'USD' as const,
  },
  outputs: {
    tipAmount: 8.25,
    total: 63.25,
    tipFormatted: '$8.25',
    totalFormatted: '$63.25',
  },
  prose:
    'On a $55.00 bill with a 15% tip, the tip is $8.25 and the total including tip is $63.25.',
} as const;
