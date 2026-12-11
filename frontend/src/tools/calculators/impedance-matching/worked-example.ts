/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'L-match 50 Ω to 100 Ω at 100 MHz',
  inputs: {
    circuitType: 'l-match' as const,
    freqHz: 100000000,
    rs: 50,
    xs: 0,
    rl: 100,
    xl: 0,
    qFactor: 3,
    dcMode: 'pass' as const,
  },
  outputs: {
    qUsed: 1,
    inductanceH: 7.957747154594767e-8,
    capacitanceF: 1.5915494309189536e-11,
    inductanceLabel: '79.5775 nH',
    capacitanceLabel: '15.9155 pF',
    zinRe: 50,
    zinIm: 0,
    matchingErrorOhm: 0,
  },
  prose:
    'An L-match from 50 Ω to 100 Ω at 100000000 Hz uses 79.5775 nH and 15.9155 pF, giving Zin ≈ 50 + j0 Ω with matching error 0 Ω.',
} as const;
