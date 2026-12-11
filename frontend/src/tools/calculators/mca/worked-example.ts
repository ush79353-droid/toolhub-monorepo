/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Singleton MCA MoM at median week 14',
  inputs: {
    plurality: 'single' as const,
    gaWeeks: 14,
    measuredPsvCm: 19.3,
  },
  outputs: {
    measuredPsvCm: 19.3,
    medianPsvCm: 19.3,
    mom: 1,
    formattedMeasured: '19.3',
    formattedMedian: '19.3',
    formattedMom: '1',
  },
  prose:
    'For a singleton pregnancy at 14 weeks with measured MCA-PSV of 19.3 cm/s equal to the median, MoM is 1.',
} as const;
