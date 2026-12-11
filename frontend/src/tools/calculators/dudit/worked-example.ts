/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'All-zero DUDIT responses for a female respondent',
  inputs: {
    sex: 'female' as const,
    q1: 0,
    q2: 0,
    q3: 0,
    q4: 0,
    q5: 0,
    q6: 0,
    q7: 0,
    q8: 0,
    q9: 0,
    q10: 0,
    q11: 0,
  },
  outputs: {
    total: 0,
    interpretation:
      'Score 0/44 — below the female screening cut (≥2) in the general-population DUDIT framing; this is not a diagnosis.',
  },
  prose:
    'With all eleven DUDIT items scored 0 for a female respondent, the total is 0/44, below the female screening cut of ≥2.',
} as const;
