/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male CDAI score in remission',
  inputs: {
    currentWeight: 70,
    idealWeight: 70,
    weightUnit: 'kg' as const,
    sex: 'male' as const,
    liquidStools: 14,
    antidiarrheal: false,
    abdominalPain: 1,
    wellBeing: 1,
    abdominalMass: 0,
    hematocrit: 42,
    complications: {
      arthritis: false,
      iritis: false,
      skin: false,
      anal: false,
      otherFistula: false,
      fever: false,
    },
  },
  outputs: {
    score: 70,
    formattedScore: '70',
    band: 'remission' as const,
    interpretation: 'CDAI < 150: commonly described as remission.',
    disclaimer:
      'Educational CDAI activity index. Does not diagnose Crohn’s disease. Interpret with a qualified gastroenterology clinician; not a treatment order.',
  },
  prose:
    'A 70 kg male with 14 liquid stools, mild pain and well-being of 1, hematocrit 42, and no complications has a CDAI score of 70 (remission).',
} as const;
