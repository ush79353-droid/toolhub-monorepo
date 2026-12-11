/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Subnet details for 192.168.1.100/24',
  inputs: {
    ip: '192.168.1.100',
    cidr: 24,
  },
  outputs: {
    subnetMask: '255.255.255.0',
    wildcardMask: '0.0.0.255',
    networkAddress: '192.168.1.0',
    broadcastAddress: '192.168.1.255',
    firstUsable: '192.168.1.1',
    lastUsable: '192.168.1.254',
    totalAddresses: 256,
    usableHosts: 254,
  },
  prose:
    'For 192.168.1.100/24, the network is 192.168.1.0, the broadcast is 192.168.1.255, and there are 254 usable hosts.',
} as const;
