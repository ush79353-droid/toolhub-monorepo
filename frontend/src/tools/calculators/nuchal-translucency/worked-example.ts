/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Expected NT and percentile at CRL 45 mm',
  inputs: {
    crlMm: 45,
    estimateGaDays: 78,
    measuredNtMm: 1.34,
    assessGaDays: 78,
  },
  outputs: {
    expectedNtMm: 1.32,
    formattedExpectedNt: '1.32',
    percentile: 81.85714285714286,
    withinNormalRange: true,
  },
  prose:
    'At CRL 45 mm (78 days GA), expected NT is 1.32 mm; a measured NT of 1.34 mm is about the 82nd percentile and within the educational normal range.',
} as const;
