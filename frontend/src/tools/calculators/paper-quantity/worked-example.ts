/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One ream to sheets and related units',
  inputs: {
    value: 1,
    unit: 'reams' as const,
  },
  outputs: {
    sheets: 500,
    quires: 20,
    reams: 1,
    bundles: 0.5,
    bales: 0.1,
  },
  prose:
    'One ream equals 500 sheets, 20 quires, 0.5 bundles, and 0.1 bales under the modern paper quantity standard.',
} as const;
