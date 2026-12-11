/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hello World in Gothic Fraktur',
  inputs: {
    text: 'Hello World',
    bold: false,
    style: 'gothic' as const,
  },
  outputs: {
    style: 'gothic' as const,
    styleLabel: 'Gothic / Fraktur',
    bold: false,
    output: 'ℌ𝔢𝔩𝔩𝔬 𝔚𝔬𝔯𝔩𝔡',
  },
  prose:
    'Converting "Hello World" with regular Gothic / Fraktur style yields ℌ𝔢𝔩𝔩𝔬 𝔚𝔬𝔯𝔩𝔡.',
} as const;
