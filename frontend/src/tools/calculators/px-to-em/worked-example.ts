/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '24 px to em at 16 px base',
  inputs: {
    px: 24,
    basePx: 16,
    sourceUnit: 'px' as const,
  },
  outputs: {
    px: 24,
    em: 1.5,
    pt: 18,
    percent: 150,
  },
  prose:
    'With a 16 px base, 24 px equals 1.5 em (18 pt, 150%).',
} as const;
