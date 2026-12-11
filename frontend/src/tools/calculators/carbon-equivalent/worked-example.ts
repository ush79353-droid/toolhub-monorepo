/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Engineering Bible S355-style composition',
  inputs: {
    c: 0.18,
    mn: 1.4,
    si: 0.3,
    cr: 0.05,
    mo: 0.02,
    v: 0.01,
    cu: 0.1,
    ni: 0.05,
    b: 0,
  },
  outputs: {
    ceAws: 0.4893,
    ceIiw: 0.4393,
    ceJwes: 0.4428,
    pcm: 0.2707,
    interpretation:
      'CE (IIW) 0.4393 wt% — good weldability (IIW guide).',
  },
  prose:
    'For C 0.18, Mn 1.4, Si 0.3 and the listed residuals, CE (IIW) is 0.4393 wt% and Pcm is 0.2707.',
} as const;
