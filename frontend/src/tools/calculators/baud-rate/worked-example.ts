/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Simple baud from 9600 bps and 1 bit/symbol',
  inputs: {
    method: 'simple' as const,
    bitRateBps: 9600,
    bitsPerSymbol: 1,
  },
  outputs: {
    baudBd: 9600,
    primaryValue: 9600,
    displayPrimary: '9.6 kBd',
  },
  prose:
    'At 9600 bps with 1 bit per symbol, the baud rate B = Rb / k is 9600 Bd (9.6 kBd).',
} as const;
