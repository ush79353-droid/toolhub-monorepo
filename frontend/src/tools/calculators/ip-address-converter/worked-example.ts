/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 192.168.0.1 to other bases',
  inputs: {
    ipv4: '192.168.0.1',
  },
  outputs: {
    octets: [192, 168, 0, 1] as const,
    dotted: '192.168.0.1',
    binary: '11000000.10101000.00000000.00000001',
    hexDotted: 'C0.A8.00.01',
    hexContinuous: 'C0A80001',
    decimal: '3232235521',
    octalDotted: '300.250.000.001',
  },
  prose:
    'The IPv4 address 192.168.0.1 is 11000000.10101000.00000000.00000001 in binary and 3232235521 in decimal.',
} as const;
