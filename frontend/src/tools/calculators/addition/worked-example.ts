/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Add two whole numbers',
  inputs: {
    a: 25,
    b: 15,
    aRaw: '25',
    bRaw: '15',
  },
  outputs: {
    sum: 40,
    formattedSum: '40',
    explanation: '25 + 15 = 40',
  },
  prose: 'Adding 25 and 15 gives a sum of 40.',
} as const;
