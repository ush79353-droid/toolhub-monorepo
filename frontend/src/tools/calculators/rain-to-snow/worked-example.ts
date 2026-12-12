/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '20 mm rain at 10:1 snow ratio',
  inputs: {
    precip: 20,
    precipUnit: 'mm' as const,
    ratio: 10,
    snowUnit: 'cm' as const,
  },
  outputs: {
    precipMm: 20,
    ratio: 10,
    snowMm: 200,
    snowInUnit: 20,
    precipFormatted: '20 mm',
    snowFormatted: '20 cm',
    ratioFormatted: '10:1',
  },
  prose:
    '20 mm of liquid-equivalent precipitation at a 10:1 snow-to-liquid ratio estimates 20 cm of snow.',
} as const;
