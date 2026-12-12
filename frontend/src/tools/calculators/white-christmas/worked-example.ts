/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Minneapolis–St. Paul historical White Christmas frequency',
  inputs: {
    mode: 'historical' as const,
    stationId: 'minneapolis-st-paul',
    thresholdCm: 2.54,
    thresholdUnit: 'in' as const,
  },
  outputs: {
    qualifyingYears: 87,
    validYears: 124,
    probabilityPercent: 70.16129032258065,
    locationLabel: 'Minneapolis / St. Paul, MN, USA',
    thresholdLabel: '≥ 1 in',
  },
  prose:
    'For Minneapolis / St. Paul with a ≥1 in snow-depth threshold, 87 of 124 valid Christmas mornings qualified—a historical White Christmas frequency of about 70.2%.',
} as const;