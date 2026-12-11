/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1y 5% and 2y 6% implied forward rate',
  inputs: {
    n1: '1',
    n1Unit: 'years' as const,
    s1Percent: '5',
    n2: '2',
    n2Unit: 'years' as const,
    s2Percent: '6',
  },
  outputs: {
    n1Years: 1,
    n2Years: 2,
    s1Decimal: 0.05,
    s2Decimal: 0.06,
    forwardRateDecimal: 0.07009523809523821,
    forwardRatePercent: 7.009523809523821,
    formattedForwardRate: '7.009524%',
  },
  prose:
    'With a 1-year spot of 5% and a 2-year spot of 6%, the implied annually compounded forward rate from year 1 to year 2 is 7.009524%.',
} as const;
