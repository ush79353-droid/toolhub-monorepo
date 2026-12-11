/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '64-hex digest identified as 256-bit family',
  inputs: {
    hash: '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824',
  },
  outputs: {
    format: 'Hexadecimal digest',
    hexValid: true,
    charCount: 64,
    byteLength: 32,
    bitLength: 256,
    statusLabel: 'Multiple possible algorithms',
    candidateNames: ['SHA-256', 'SHA-512/256', 'SHA3-256', 'BLAKE2s-256'],
  },
  prose:
    'A 64-character hex digest (32 bytes, 256 bits) matches multiple possible algorithms including SHA-256, SHA-512/256, SHA3-256, and BLAKE2s-256.',
} as const;
