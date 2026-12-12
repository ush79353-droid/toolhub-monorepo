/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult DRI with serum 25(OH)D in nmol/L',
  inputs: {
    ageText: '30',
    ageUnit: 'yrs' as const,
    serumKnown: 'yes' as const,
    serumAnalyte: '25ohd' as const,
    serumValueText: '25',
    serumUnit: 'nmol_L' as const,
  },
  outputs: {
    ageYears: 30,
    driMcgPerDay: 15,
    driIuPerDay: 600,
    lifeStageLabel: '19–50 years',
    serumNgPerMl: 10,
    serumNmolPerL: 25,
    serumBand: 'deficiency_risk' as const,
    serumBandLabel: 'Associated with vitamin D deficiency',
  },
  prose:
    'At age 30 the RDA is 15 mcg/day (600 IU) for 19–50 years; serum 25 nmol/L converts to 10 ng/mL, in the deficiency-risk band.',
} as const;