/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Generate odd parity bit appended',
  inputs: {
    message: '1011',
    position: 5,
  },
  outputs: {
    parityBit: '0',
    finalMessage: '10110',
    onesCount: 3,
    totalOnes: 3,
    isValid: true,
    statusLabel: 'Odd parity achieved',
  },
  prose:
    'For message 1011 with the parity bit appended at position 5, the odd parity bit is 0 and the final message is 10110.',
} as const;
