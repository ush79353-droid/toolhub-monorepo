/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Classic pivot from high 110, low 90, close 100',
  inputs: {
    method: 'classic' as const,
    high: 110,
    low: 90,
    close: 100,
    open: null,
  },
  outputs: {
    pivot: 100,
    r1: 110,
    r2: 120,
    r3: 130,
    r4: null,
    s1: 90,
    s2: 80,
    s3: 70,
    s4: null,
  },
  prose:
    'With high 110, low 90, and close 100, the classic pivot is 100 with R1 110, R2 120, R3 130 and S1 90, S2 80, S3 70.',
} as const;
