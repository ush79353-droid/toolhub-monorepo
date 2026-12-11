/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Oil required for 1 L at 50:1',
  inputs: {
    gasMl: 1000,
    ratio: 50,
  },
  outputs: {
    oilMl: 20,
  },
  prose:
    'Mixing 1000 mL of gasoline at a 50:1 ratio requires 20 mL of oil.',
} as const;
