/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Graham Number from EPS and BVPS',
  inputs: {
    earningsPerShare: 5,
    bookValuePerShare: 20,
  },
  outputs: {
    grahamNumber: 47.43416490252569,
  },
  prose:
    'With earnings per share of 5 and book value per share of 20, the Graham Number is 47.43416490252569.',
} as const;
