/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12-character password from full printable pool',
  inputs: {
    length: 12,
    lowercase: true,
    uppercase: true,
    digits: true,
    symbols: true,
    customEnabled: false,
    customChars: '',
  },
  outputs: {
    poolSize: 94,
    entropyBits: 78.65506622013166,
    combinationsDisplay: '4.76 × 10^23',
    strengthTier: 'strong' as const,
    strengthLabel: 'Strong',
  },
  prose:
    'A 12-character password drawn from a pool of 94 characters (lowercase, uppercase, digits, and symbols) has about 78.655066 bits of entropy (4.76 × 10^23 combinations), rated Strong.',
} as const;
