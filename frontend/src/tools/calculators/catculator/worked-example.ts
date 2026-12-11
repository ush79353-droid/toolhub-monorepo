/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All dominant answers on the Catculator quiz',
  inputs: {
    answers: {
      affection: 'a1',
      sleep: 's1',
      food: 'f1',
      drinking: 'd1',
      vacation: 'v1',
    },
  },
  outputs: {
    complete: true,
    primaryTraitId: 'dominant',
    headline: "Hey, you're a dominant cat.",
    traitBullets: [
      'Wants what other people have',
      'Your words have weight',
      'People want to get on your good side',
      'Can walk over people',
      'Might not be well liked',
      'Constant struggle to stay on top',
    ],
    scores: [
      {
        traitId: 'dominant',
        label: 'Dominant cat',
        count: 5,
        percent: 100,
      },
      {
        traitId: 'unpredictable',
        label: 'Unpredictable cat',
        count: 0,
        percent: 0,
      },
      { traitId: 'shy', label: 'Shy cat', count: 0, percent: 0 },
      {
        traitId: 'extroverted',
        label: 'Extroverted cat',
        count: 0,
        percent: 0,
      },
      {
        traitId: 'agreeable',
        label: 'Agreeable cat',
        count: 0,
        percent: 0,
      },
    ],
  },
  prose:
    "Answering a1/s1/f1/d1/v1 makes you a dominant cat at 100% (headline: Hey, you're a dominant cat.).",
} as const;
