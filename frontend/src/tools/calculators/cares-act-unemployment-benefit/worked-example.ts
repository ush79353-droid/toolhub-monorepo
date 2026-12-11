/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'CARES Act unemployment historical notice',
  inputs: {
    title: 'Unemployment Benefit Calculator - CARES Act',
  },
  outputs: {
    unemploymentCalculatorHref: '/tools/unemployment-calculator-unemployment-rate',
    summary:
      'Unemployment Benefit Calculator - CARES Act | Omega Calculators\nHistorical notice only; CARES Act pandemic unemployment supplements are not available for current claims (2026).\nThe Coronavirus Aid, Relief, and Economic Security (CARES) Act (Pub. L. 116-136) provided temporary pandemic unemployment relief, including Federal Pandemic Unemployment Compensation.\nThose historical benefit calculators are no longer valid for new claims.\nFor unemployment-rate calculations, use the Unemployment Calculator: /tools/unemployment-calculator-unemployment-rate',
  },
  prose:
    'The CARES Act unemployment notice states pandemic supplements are not available for current claims (2026) and points to /tools/unemployment-calculator-unemployment-rate for unemployment-rate calculations.',
} as const;
