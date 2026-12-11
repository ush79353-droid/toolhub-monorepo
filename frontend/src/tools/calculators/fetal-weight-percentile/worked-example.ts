/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Hadlock EFW at 20 weeks (Omni biometry fixture)',
  inputs: {
    sex: 'unknown' as const,
    weeks: 20,
    hcCm: 18,
    acCm: 15.4,
    bpdCm: 5.62,
    flCm: 3,
    resultWeightUnit: 'g' as const,
  },
  outputs: {
    gestationalDay: 140,
    efwGrams: 334.36613104851324,
    efwDisplay: 334.37,
    bandKind: 'between' as const,
    lowerPercentile: 25,
    upperPercentile: 50,
    headline: 'Your baby is between the 25th and 50th percentiles.',
    normalRange: true,
    normalRangeText: "Your baby's weight is within normal range.",
  },
  prose:
    'At 20 weeks with HC 18 cm, AC 15.4 cm, BPD 5.62 cm, and FL 3 cm, Hadlock EFW is 334.37 g, between the 25th and 50th FMF percentiles and within the normal range.',
} as const;
