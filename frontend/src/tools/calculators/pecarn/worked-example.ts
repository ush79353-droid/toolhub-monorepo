/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PECARN high-risk pathway under 2 years',
  inputs: {
    ageGroup: 'under2' as const,
    highRiskPresent: 'yes' as const,
    intermediatePresent: null,
  },
  outputs: {
    pathway: 'high',
    recommendation: 'CT recommended (high-risk predictor present).',
  },
  prose:
    'For a child under 2 years with a high-risk PECARN predictor present, the pathway is high and CT is recommended.',
} as const;
