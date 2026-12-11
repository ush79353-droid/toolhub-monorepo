/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Perfect AP English Language practice composite',
  inputs: {
    reading: 45,
    synthesis: 6,
    rhetorical: 6,
    argument: 6,
  },
  outputs: {
    reading: 45,
    synthesis: 6,
    rhetorical: 6,
    argument: 6,
    frqTotal: 18,
    mcWeighted: 45,
    frqWeighted: 55,
    composite: 100,
    apScore: 5 as const,
    qualification: 'Extremely well qualified',
    summaryText: 'AP® 5 · composite 100/100',
  },
  prose:
    'A perfect AP English Language practice exam (reading MC 45 and essays 6+6+6) yields composite 100 and an estimated AP® score of 5.',
} as const;
