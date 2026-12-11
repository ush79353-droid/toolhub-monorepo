/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One US gallon to pints',
  inputs: {
    source: 'usGal' as const,
    value: 1,
  },
  outputs: {
    usGal: 1,
    ukGal: 0.8326741846289888,
    usPt: 8,
    ukPt: 6.66139347703191,
    explanation:
      '1 US gal = 8 US pt · 0.83267418462899 UK gal = 6.661393477032 UK pt',
  },
  prose:
    '1 US gallon equals 8 US pints (0.8326741846289888 UK gallons = 6.66139347703191 UK pints).',
} as const;
