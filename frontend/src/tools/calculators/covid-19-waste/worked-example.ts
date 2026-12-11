/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Unavailable notice with plastic footprint link',
  inputs: {
    title: 'COVID-19 Waste Calculator',
  },
  outputs: {
    summary:
      'COVID-19 Waste Calculator | Omega Calculators\nThis calculator is unavailable at this time.\nPandemic PPE waste rates are time-sensitive and were retired with the Omni live tool — this page does not invent mask/glove emission factors.\nAlternatively, see the Plastic Footprint Calculator: /tools/plastic-footprint-calculator',
    plasticFootprintHref: '/tools/plastic-footprint-calculator',
  },
  prose:
    'The COVID-19 Waste Calculator is unavailable at this time and points users to the Plastic Footprint Calculator at /tools/plastic-footprint-calculator.',
} as const;
