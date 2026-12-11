/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 bar to psi',
  inputs: {
    source: 'primary' as const,
    primary: 1,
    secondary: null,
    primaryUnit: 'bar' as const,
    secondaryUnit: 'psi' as const,
  },
  outputs: {
    bar: 1,
    psi: 14.503773773020923,
    display: '14.503773773021',
  },
  prose: '1 bar equals 14.503773773021 psi when converted via pascals.',
} as const;
