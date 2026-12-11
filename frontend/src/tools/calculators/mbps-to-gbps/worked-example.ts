/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 Mbps to Gbps',
  inputs: {
    value: '1000',
    fromUnit: 'Mbps' as const,
    toUnit: 'Gbps' as const,
  },
  outputs: {
    result: '1',
  },
  prose:
    'A data rate of 1000 Mbps converts to 1 Gbps.',
} as const;
