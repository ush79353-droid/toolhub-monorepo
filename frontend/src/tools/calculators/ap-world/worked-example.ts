/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Partial AP World practice scores',
  inputs: {
    mcq: 42,
    saq1: 2,
    saq2: 3,
    saq3: 2,
    dbq: 5,
    leq: 4,
  },
  outputs: {
    saqTotal: 7,
    mcqContribution: 30.545454545454547,
    saqContribution: 15.555555555555555,
    dbqContribution: 17.857142857142858,
    leqContribution: 10,
    composite: 73.95815295815297,
    compositeDisplay: '73.96',
    apScore: 3,
    qualification: 'Qualified',
  },
  prose:
    'With 42 MCQ correct, SAQ scores 2+3+2, DBQ 5, and LEQ 4, the composite is 73.96 for an estimated AP® score of 3 (Qualified).',
} as const;
