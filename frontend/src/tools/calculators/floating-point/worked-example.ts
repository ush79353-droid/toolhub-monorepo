/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Float32 encoding of 12.5',
  inputs: {
    value: 12.5,
    format: 'float32' as const,
  },
  outputs: {
    bitString: '01000001010010000000000000000000',
    hex: '41480000',
    displayHex: '0x41480000',
    classification: 'normalized',
    representedValue: 12.5,
    signBit: '0',
    exponentBits: '10000010',
    fractionBits: '10010000000000000000000',
    absoluteError: 0,
  },
  prose:
    'The float32 encoding of 12.5 is binary 01000001010010000000000000000000 (hex 0x41480000), a normalized value with zero absolute error.',
} as const;
