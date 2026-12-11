/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '250 pence to pounds',
  inputs: {
    pence: 250,
  },
  outputs: {
    pounds: 2.5,
    formattedPence: '250',
    formattedPounds: '2.50',
  },
  prose:
    '250 pence equals £2.50 (100 pence = 1 pound).',
} as const;
