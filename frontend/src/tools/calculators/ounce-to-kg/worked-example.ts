/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '16 ounces to kilograms',
  inputs: {
    source: 'oz' as const,
    oz: 16,
    kg: null,
    lb: null,
  },
  outputs: {
    source: 'oz' as const,
    oz: 16,
    kg: 0.45359237,
    lb: 1,
    explanation: '16 oz × 0.028349523125 = 0.45359237 kg',
  },
  prose:
    '16 ounces converts to 0.45359237 kg (1 lb), using 0.028349523125 kg per ounce.',
} as const;
