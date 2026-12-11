/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Perfect AP Chemistry practice composite',
  inputs: {
    multipleChoice: 60,
    lq1: 10,
    lq2: 10,
    lq3: 10,
    sq1: 4,
    sq2: 4,
    sq3: 4,
    sq4: 4,
  },
  outputs: {
    multipleChoice: 60,
    lq1: 10,
    lq2: 10,
    lq3: 10,
    sq1: 4,
    sq2: 4,
    sq3: 4,
    sq4: 4,
    frqTotal: 46,
    mcWeighted: 50,
    frqWeighted: 50,
    composite: 100,
    apScore: 5 as const,
    qualification: 'Extremely well qualified',
    summaryText: 'AP® 5 · composite 100/100',
  },
  prose:
    'A perfect AP Chemistry practice exam (MC 60 and FRQ 10+10+10+4+4+4+4) yields composite 100 and an estimated AP® score of 5.',
} as const;
