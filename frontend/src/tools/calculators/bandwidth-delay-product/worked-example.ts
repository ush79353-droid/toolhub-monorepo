/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 Mbit/s link with 50 ms RTT',
  inputs: {
    bandwidth: 100,
    bandwidthUnit: 'Mbit/s' as const,
    rtt: 50,
    rttUnit: 'ms' as const,
    bdpUnit: 'Mbit' as const,
  },
  outputs: {
    bdpBits: 5000000,
    displayValue: '5',
    displayUnit: 'Mbit' as const,
    equivalentBytes: '625 KB',
  },
  prose:
    'A link at 100 Mbit/s with 50 ms RTT has a bandwidth-delay product of 5 Mbit (625 KB).',
} as const;
