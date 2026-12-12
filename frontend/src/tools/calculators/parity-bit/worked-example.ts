/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Generate even parity for 1011001',
  inputs: {
    mode: 'generate' as const,
    parity: 'even' as const,
    binary: '1011001',
  },
  outputs: {
    onesCount: 4,
    parityBit: '0',
    onesWithParity: 4,
    protectedMessage: '10110010',
    verifyValid: true,
    verifyStatus: 'Valid even parity.',
  },
  prose:
    'For data 1011001 under even parity, the parity bit is 0 and the protected message is 10110010.',
} as const;
