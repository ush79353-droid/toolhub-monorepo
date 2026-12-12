/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'DDR4-3200 CL16',
  inputs: {
    memoryType: 'ddr4' as const,
    frequency: '3200',
    frequencyUnit: 'mts' as const,
    casLatency: '16',
    tRCD: '',
    tRP: '',
    tRAS: '',
    commandRate: '',
  },
  outputs: {
    dataRateMTs: 3200,
    clockMhz: 1600,
    tckNs: 0.625,
    casLatencyCycles: 16,
    casLatencyNs: 10,
    bandwidthMBps: 25600,
  },
  prose:
    'DDR4-3200 with CL16 has a theoretical CAS latency of 10 ns (clock 1600 MHz, tCK 0.625 ns).',
} as const;
