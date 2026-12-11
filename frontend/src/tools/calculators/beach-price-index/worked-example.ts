/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Day-at-the-beach expense index',
  inputs: {
    sunscreen: 12,
    water: 2.5,
    beer: 5,
    iceCream: 4,
    lunch: 18,
    facilityFee: 8,
    currency: 'USD' as const,
  },
  outputs: {
    total: 49.5,
    display: '$49.50',
  },
  prose:
    'Sunscreen $12, water $2.50, beer $5, ice cream $4, lunch $18, and a $8 facility fee total a beach price index of $49.50.',
} as const;
