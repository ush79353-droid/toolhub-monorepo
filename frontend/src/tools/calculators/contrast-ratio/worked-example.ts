/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Black on white contrast ratio',
  inputs: {
    rgb1: { r: 0, g: 0, b: 0 },
    rgb2: { r: 255, g: 255, b: 255 },
    focus: 'normal-text' as const,
  },
  outputs: {
    hex1: '#000000',
    hex2: '#FFFFFF',
    luminance1: 0,
    luminance2: 1,
    contrastRatio: 21,
    contrastLabel: '21.00:1',
    passes: {
      aaNormal: true,
      aaaNormal: true,
      aaLarge: true,
      aaaLarge: true,
      aaUi: true,
    },
    focusMessage:
      'This color combination (21.00:1) meets WCAG AAA for normal text.',
  },
  prose:
    'Black (#000000) on white (#FFFFFF) has a contrast ratio of 21.00:1 and meets WCAG AAA for normal text.',
} as const;
