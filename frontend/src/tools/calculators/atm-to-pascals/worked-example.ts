/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One atmosphere to pascals',
  inputs: {
    source: 'atm' as const,
    atm: 1,
    pascals: null,
  },
  outputs: {
    source: 'atm' as const,
    atm: 1,
    pascals: 101325,
    explanation: '1 atm × 101,325 = 101,325 Pa',
  },
  prose: '1 atm equals 101325 Pa (1 atm × 101,325).',
} as const;
