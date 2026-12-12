/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1.2 m rise at 1:12 straight',
  inputs: {
    riseM: 1.2,
    ratioN: 12,
    rampType: 'straight' as const,
  },
  outputs: {
    ratioLabel: '1:12',
    angleDeg: 4.7636,
    gradePercent: 8.3333,
    runM: 14.4,
    rampLengthM: 14.4499,
    interpretation:
      '1.2 m rise at 1:12 → 4.76°, 8.33% grade, run 14.4 m, length 14.45 m.',
  },
  prose:
    'A straight ramp with 1.2 m rise at a 1:12 ratio has a 4.7636° angle, 8.3333% grade, 14.4 m run, and 14.4499 m ramp length.',
} as const;
