/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Grade I, node-negative, no LVI',
  inputs: {
    grade: 'I' as const,
    lymphNodes: 'negative' as const,
    lvi: 'none' as const,
  },
  outputs: {
    score: 16,
    riskPercent: 8.5,
    formattedRiskPercent: '8.5%',
  },
  prose:
    'Grade I tumor with negative lymph nodes and no lymphovascular invasion scores 16, corresponding to an 8.5% local recurrence risk on the published lookup.',
} as const;
