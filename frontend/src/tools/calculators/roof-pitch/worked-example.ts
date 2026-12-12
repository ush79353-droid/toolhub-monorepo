/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rise 1.5 m and run 6 m',
  inputs: {
    riseM: 1.5,
    runM: 6,
  },
  outputs: {
    riseM: 1.5,
    runM: 6,
    rafterM: 6.184658,
    pitchDeg: 14.036243,
    pitchPct: 25,
    pitchX12: 3,
    interpretation: '3:12 (25%, 14°) · rafter 6.185 m.',
  },
  prose:
    'A roof with 1.5 m rise and 6 m run is a 3:12 pitch (25%, 14.036243°) with a rafter length of 6.184658 m.',
} as const;
