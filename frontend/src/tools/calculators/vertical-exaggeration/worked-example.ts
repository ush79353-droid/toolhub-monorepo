/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Vertical 1/200 over horizontal 1/4000',
  inputs: {
    verticalScale: '1/200',
    horizontalScale: '1/4000',
  },
  outputs: {
    ve: 20,
    veLabel: '20×',
    kind: 'exaggeration' as const,
  },
  prose:
    'Map scales 1/200 vertical and 1/4000 horizontal give vertical exaggeration 20×.',
} as const;