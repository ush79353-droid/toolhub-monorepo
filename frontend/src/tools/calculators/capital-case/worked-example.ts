/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Capital case for a short phrase',
  inputs: {
    text: 'welcome to omega calculators',
  },
  outputs: {
    result: 'Welcome To Omega Calculators',
  },
  prose:
    'Converting "welcome to omega calculators" to capital case yields "Welcome To Omega Calculators".',
} as const;
