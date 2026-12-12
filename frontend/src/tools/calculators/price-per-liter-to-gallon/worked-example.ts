/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1.5 per liter to US gallon',
  inputs: {
    source: 'perLiter' as const,
    pricePerLiter: 1.5,
    gallonSystem: 'us' as const,
    currency: 'USD' as const,
  },
  outputs: {
    pricePerGallon: 5.678117675999999,
    litersPerGallon: 3.785411784,
  },
  prose:
    'A price of 1.5 per liter equals 5.678117675999999 per US gallon (× 3.785411784 liters per US gallon).',
} as const;
