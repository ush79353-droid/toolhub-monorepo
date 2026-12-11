/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All items scored 1 on the Fatigue Severity Scale',
  inputs: {
    motivation: '1',
    exercise: '1',
    easilyFatigued: '1',
    physicalFunctioning: '1',
    frequentProblems: '1',
    sustainedPhysical: '1',
    duties: '1',
    disabling: '1',
    workFamilySocial: '1',
  },
  outputs: {
    mean: 1,
    total: 9,
    aboveThreshold: false,
    bandLabel:
      'Mean < 4 — below a commonly cited FSS fatigue threshold (educational context).',
  },
  prose:
    'Answering 1 on all nine FSS items yields a mean of 1 and a total of 9, below the commonly cited threshold of 4.',
} as const;
