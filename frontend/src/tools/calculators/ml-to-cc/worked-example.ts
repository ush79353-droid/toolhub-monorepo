/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 250 mL to cc',
  inputs: {
    ml: 250,
  },
  outputs: {
    ml: 250,
    liters: 0.25,
    cc: 250,
  },
  prose:
    '250 mL equals 250 cc (0.25 L), because 1 mL = 1 cc.',
} as const;
