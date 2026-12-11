/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Male mid-parental height prediction',
  inputs: {
    motherCm: 164,
    fatherCm: 178,
    sex: 'male' as const,
  },
  outputs: {
    predictedCm: 177.5,
    rangeLowCm: 169,
    rangeHighCm: 186,
    feet: 5,
    inches: 9.881889763779526,
    displayImperial: '5 ft 9.9 in',
    displayMetric: '177.5 cm',
    formula: '(Father + Mother + 13) / 2',
  },
  prose:
    'With a mother of 164 cm and a father of 178 cm, the male mid-parental predicted height is 177.5 cm (5 ft 9.9 in), with a typical range of 169–186 cm.',
} as const;
