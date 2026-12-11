/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rectangular aquarium 100×40×50 cm',
  inputs: {
    shape: 'rectangular' as const,
    length: '100',
    width: '40',
    height: '50',
    lengthUnit: 'cm' as const,
  },
  outputs: {
    volumeCm3: 200000,
    volumeLiters: 200,
    displayLabel: '200.00 L',
  },
  prose:
    'A rectangular aquarium 100 cm long, 40 cm wide, and 50 cm high holds 200 liters (200,000 cm³) of geometric capacity.',
} as const;
