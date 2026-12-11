/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One-site Army body fat for a 25-year-old woman',
  inputs: {
    activeDuty: true,
    sex: 'female' as const,
    ageYears: 25,
    weightLb: 165,
    abdomenIn: 30,
    heightIn: 0,
    neckIn: 0,
    waistIn: 0,
    hipIn: 0,
  },
  outputs: {
    model: 'one_site' as const,
    sex: 'female' as const,
    bodyFatPercentRaw: 26.475,
    bodyFatPercent: 26,
    formattedBodyFatPercent: '26',
    ageYears: 25,
    maxStandard: {
      ageGroupLabel: '21–27',
      maxPercent: 32,
    },
    withinStandard: true,
  },
  prose:
    'A 25-year-old woman weighing 165 lb with a 30 in abdomen measures about 26% body fat on the Army one-site method (under the 32% max for ages 21–27).',
} as const;
