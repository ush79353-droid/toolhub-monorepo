/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 1000 bytes to kilobytes',
  inputs: {
    value: '1000',
    fromUnit: 'B' as const,
    toUnit: 'KB' as const,
  },
  outputs: {
    result: '1',
  },
  prose: '1000 B converts to 1 KB under decimal (SI) units.',
} as const;
