/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Convert 180 inches to yards',
  inputs: {
    source: 'inches' as const,
    inches: 180,
    yards: null,
  },
  outputs: {
    inches: 180,
    yards: 5,
    explanation: '180 in ÷ 36 = 5 yd',
  },
  prose:
    '180 inches equals 5 yards.',
} as const;
