/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Medium-kernel sample yield',
  inputs: {
    kernelsPerEar: 800,
    earsInSample: 30,
    fieldAcres: 10,
    kernelSize: 'medium' as const,
  },
  outputs: {
    yieldPerAcreBu: 266.6667,
    totalYieldBu: 2666.6667,
    profit: null,
    interpretation:
      '≈ 266.67 bu/ac; total ≈ 2666.67 bu (medium kernels @ 90,000 /bu).',
  },
  prose:
    'With 800 kernels per ear, 30 ears in a 1/1000-acre sample, medium kernels, and 10 field acres, yield is 266.6667 bu/ac (2,666.6667 bu total).',
} as const;
