/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 US gallons to cubic feet',
  inputs: {
    source: 'usGal' as const,
    value: 10,
  },
  outputs: {
    source: 'usGal',
    usGal: 10,
    ukGal: 8.326741846289888,
    ft3: 1.3368055555555556,
    explanation: '10 US gal → 8.32674184629 UK gal · 1.336805555556 ft³',
  },
  prose:
    '10 US gallons equal about 8.32674184629 UK gallons and 1.336805555556 ft³.',
} as const;
