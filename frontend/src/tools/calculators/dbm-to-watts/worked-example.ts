/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'dBm to watts at 0 dBm',
  inputs: {
    mode: 'dbmToWatts' as const,
    dbm: 0,
  },
  outputs: {
    value: 0.001,
    display: '0.001',
  },
  prose:
    'A level of 0 dBm converts to 0.001 W (1 mW).',
} as const;
