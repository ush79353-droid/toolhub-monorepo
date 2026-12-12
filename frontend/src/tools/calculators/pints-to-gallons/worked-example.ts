/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 US pint to gallons',
  inputs: {
    source: 'usPt' as const,
    value: 1,
  },
  outputs: {
    usPt: 1,
    ukPt: 0.8326741846289888,
    usGal: 0.125,
    ukGal: 0.1040842730786236,
    explanation:
      '1 US pt = 0.125 US gal · 0.83267418462899 UK pt = 0.10408427307862 UK gal',
  },
  prose:
    '1 US pint equals 0.125 US gallon (0.8326741846289888 UK pint, 0.1040842730786236 UK gallon).',
} as const;
