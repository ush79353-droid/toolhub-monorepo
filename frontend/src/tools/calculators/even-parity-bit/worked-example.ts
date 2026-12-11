/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Generate even parity bit for binary message',
  inputs: {
    message: '1011',
    position: 5,
  },
  outputs: {
    onesCount: 3,
    parityBit: '1',
    finalMessage: '10111',
    totalOnes: 4,
    isValid: true,
    statusLabel: 'Even parity achieved',
  },
  prose:
    'For binary message 1011 with 3 ones, the even parity bit is 1; inserting it at position 5 yields 10111 with 4 ones.',
} as const;
