/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Maximum low-risk Braden scores',
  inputs: {
    sensoryPerception: 4,
    moisture: 4,
    activity: 4,
    mobility: 4,
    nutrition: 4,
    frictionShear: 3,
  },
  outputs: {
    total: 23,
    band: 'average',
    bandLabel: 'Average',
    interpretationSentence:
      'According to the score of 23 points, this patient belongs to the Average group.',
  },
  prose:
    'With all Braden subscales at their maximum (sensory 4, moisture 4, activity 4, mobility 4, nutrition 4, friction/shear 3), the total is 23 — Average risk band.',
} as const;
