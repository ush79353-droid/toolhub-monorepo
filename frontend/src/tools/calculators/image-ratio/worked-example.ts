/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1920×1080 resized to 1280×720 at 16:9',
  inputs: {
    w1: 1920,
    h1: 1080,
    w2: 1280,
    h2: 720,
    drive: 'w2' as const,
    presetLabel: '16:9',
  },
  outputs: {
    pct: -33.3333333333,
    pctWidth: -33.3333333333,
    pctHeight: -33.3333333333,
    originalRatioLabel: '16:9',
    originalDecimal: 1.77777777778,
    newRatioLabel: '16:9',
    newDecimal: 1.77777777778,
    ratioMaintained: true,
    explanation:
      '1920 × 1080 (16:9) → 1280 × 720 (16:9); change -33.33%. Aspect ratio maintained.',
  },
  prose:
    'Resizing 1920×1080 (16:9) to 1280×720 keeps the 16:9 ratio with a −33.33% change.',
} as const;
