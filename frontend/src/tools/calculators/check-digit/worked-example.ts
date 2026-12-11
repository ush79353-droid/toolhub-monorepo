/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'GS1 check digit for EAN-13 payload',
  inputs: {
    payload: '400638133393',
  },
  outputs: {
    checkDigit: '1',
    weightedSum: 89,
    remainder: 9,
    completeGTIN: '4006381333931',
  },
  prose:
    'For EAN-13 payload 400638133393, the GS1 Modulo 10 check digit is 1 (weighted sum 89), giving complete code 4006381333931.',
} as const;
