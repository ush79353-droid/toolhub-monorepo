/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Expected pCO₂ for bicarbonate 12 mmol/L',
  inputs: {
    bicarbonateText: '12',
    bicarbonateUnit: 'mmol_l' as const,
    resultUnit: 'mmHg' as const,
    showRangeLimits: true,
  },
  outputs: {
    expectedDisplay: 26,
    lowerDisplay: 24,
    upperDisplay: 28,
    formattedExpected: '26',
    formattedLower: '24',
    formattedUpper: '28',
  },
  prose:
    'Bicarbonate 12 mmol/L gives expected compensatory pCO₂ of 26 mmHg (teaching range 24–28 mmHg).',
} as const;