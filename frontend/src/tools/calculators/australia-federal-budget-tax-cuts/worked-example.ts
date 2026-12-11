/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Unavailable notice with GST calculator link',
  inputs: {
    title: 'Income Tax Cuts Calculator - Australia Federal Budget 2020/21',
  },
  outputs: {
    gstCalculatorHref: '/tools/gst-calculator',
    summary:
      'Income Tax Cuts Calculator - Australia Federal Budget 2020/21 | Omega Calculators\nThis calculator is unavailable at this time.\nHistorical notice only; does not calculate current Australian income tax and does not invent 2020/21 brackets, refunds, or eligibility rules.\nAustralia Federal Budget 2020/21 announced personal income tax measures; Budget proposals are distinct from enacted legislation administered by the ATO.\nAlternatively, see the GST Calculator: /tools/gst-calculator',
  },
  prose:
    'This Australia Federal Budget 2020/21 income tax cuts calculator is unavailable at this time; alternatively see the GST Calculator at /tools/gst-calculator.',
} as const;
