/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'BEY for a short-term discount bond',
  inputs: {
    bondPrice: 980,
    faceValue: 1000,
    daysToMaturity: 180,
  },
  outputs: {
    beyPercent: 4.138321995464852,
  },
  prose:
    'A $1,000 face-value discount bond priced at $980 with 180 days to maturity has a bond equivalent yield of 4.138321995464852%.',
} as const;
