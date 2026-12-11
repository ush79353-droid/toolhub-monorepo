/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Historical LWA notice summary',
  inputs: {
    title: 'Unemployment Benefit Calculator - Lost Wages Assistance (LWA)',
  },
  outputs: {
    summaryText:
      'Unemployment Benefit Calculator - Lost Wages Assistance (LWA) | Omega Calculators\nHistorical notice only; Lost Wages Assistance (LWA) is not available for current claims (2026).\nLWA was a temporary 2020 FEMA Other Needs Assistance program authorized by presidential memorandum under the Stafford Act; not an enacted “LWA Act.”\nIt followed CARES Act Federal Pandemic Unemployment Compensation as a short-term supplemental bridge. FEMA guidance: lost-wages supplemental payments ended December 27, 2020.\nThis page does not estimate weekly benefits, eligibility, or application deadlines.\nFor monthly loan installment and total-interest estimates, use the Loan Calculator: /tools/loan-calculator',
    loanCalculatorHref: '/tools/loan-calculator',
  },
  prose:
    'The LWA tool returns a historical notice that Lost Wages Assistance ended December 27, 2020, and links to the Loan Calculator at /tools/loan-calculator.',
} as const;
