/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Normal coded GCS, SBP, and RR',
  inputs: {
    gcsCode: 4,
    sbpCode: 4,
    rrCode: 4,
  },
  outputs: {
    weightedRts: 7.8408,
    triageRts: 12,
  },
  prose:
    'With GCS, SBP, and RR codes all 4, weighted RTS is 7.8408 and triage RTS is 12.',
} as const;
