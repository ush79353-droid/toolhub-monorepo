/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 500 mg to pounds',
  inputs: {
    source: 'milligrams' as const,
    milligrams: 500,
  },
  outputs: {
    milligrams: 500,
    pounds: 0.001102311310924388,
    explanation: '500 ÷ 453592.37 = 0.001102311310924 lb',
    displayPounds: '0.001102311310924',
  },
  prose:
    '500 mg equals 0.001102311310924 lb (500 ÷ 453592.37).',
} as const;
