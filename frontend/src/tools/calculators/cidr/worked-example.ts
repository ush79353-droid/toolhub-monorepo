/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'CIDR block 192.168.1.0/24',
  inputs: {
    octets: [192, 168, 1, 0],
    prefix: 24,
  },
  outputs: {
    cidrNotation: '192.168.1.0/24',
    networkAddress: '192.168.1.0',
    broadcastAddress: '192.168.1.255',
    subnetMask: '255.255.255.0',
    wildcardMask: '0.0.0.255',
    firstUsable: '192.168.1.1',
    lastUsable: '192.168.1.254',
    totalAddresses: 256,
    usableHosts: 254,
  },
  prose:
    'For 192.168.1.0/24, the network is 192.168.1.0, broadcast is 192.168.1.255, usable hosts run from 192.168.1.1 to 192.168.1.254 (254 of 256 addresses), and the subnet mask is 255.255.255.0.',
} as const;
