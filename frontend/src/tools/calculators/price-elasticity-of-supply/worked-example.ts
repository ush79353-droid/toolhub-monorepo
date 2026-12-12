/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Unit-elastic supply (standard method)',
  method: 'standard' as const,
  inputs: {
    price1: 100,
    price2: 120,
    quantity1: 500,
    quantity2: 600,
  },
  outputs: {
    pes: 1,
    display: '+1.00',
    classification: 'unitElastic' as const,
    percentPrice: 20,
    percentQuantity: 20,
  },
  prose:
    'When price rises from 100 to 120 (20%) and quantity supplied rises from 500 to 600 (20%), standard PES is +1.00 (unit elastic).',
} as const;
