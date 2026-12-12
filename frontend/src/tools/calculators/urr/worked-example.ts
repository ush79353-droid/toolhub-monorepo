/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Pre 60 mg/dL urea to post 18 mg/dL',
  inputs: {
    preUreaText: '60',
    postUreaText: '18',
    preUnit: 'mg_dl' as const,
    postUnit: 'mg_dl' as const,
  },
  outputs: {
    urrPercent: 70,
    formattedUrr: '70',
  },
  prose:
    'With pre-dialysis urea 60 mg/dL and post-dialysis urea 18 mg/dL, the urea reduction ratio is 70%.',
} as const;