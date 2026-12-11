/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12×8 ft pad, 3 in deep with 10% waste',
  inputs: {
    shape: 'rectangular' as const,
    lengthM: 3.6576000000000004,
    widthM: 2.4384,
    depthM: 0.07619999999999999,
    wastePct: 10,
  },
  outputs: {
    volumeM3: 0.747565,
    weightT: 1.3305,
    interpretation: '0.748 m³ · 1.33 t @10% waste.',
  },
  prose:
    'A 12×8 ft rectangular area at 3 in depth with 10% waste needs about 0.747565 m³ of crushed stone (≈1.3305 t).',
} as const;
