/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Healthy default lifestyle profile',
  inputs: {
    sex: 'male' as const,
    workActivity: 'moderate' as const,
    household: 'under2h' as const,
    cycling: 'under2h' as const,
    gym: 'under2h' as const,
    produce: '8-12' as const,
    meat: '2-4' as const,
    cereals: 'gt4.5' as const,
    fish: '2-3' as const,
    dairy: '2-3' as const,
    oliveOil: '0.75-7' as const,
    alcohol: '3-4' as const,
    smoking: 'never' as const,
    cigarettesPerDay: null,
    smokingYears: null,
  },
  outputs: {
    score: 0,
    dietScore: 36,
    activityScore: 4,
    packYears: 0,
    lowDiet: false,
    sedentary: false,
    heavySmoker: false,
    heavyAlcohol: false,
    interpretation: 'risk of vision impairment not increased.',
    scoreLabel: 'SCORE',
  },
  prose:
    'With diet score 36, activity score 4, and no smoking or heavy alcohol, the unhealthy-behaviour score is 0 and vision-impairment risk is not increased.',
} as const;