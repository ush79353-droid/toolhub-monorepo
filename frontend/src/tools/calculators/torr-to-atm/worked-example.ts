/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '760 Torr equals 1 atmosphere',
  inputs: {
    source: 'Torr' as const,
    torr: 760,
    atm: null,
  },
  outputs: {
    source: 'Torr' as const,
    torr: 760,
    atm: 1,
    pascals: 101325,
  },
  prose:
    '760 Torr converts to exactly 1 atm (101,325 Pa), since 1 atmosphere is defined as 760 Torr.',
} as const;
