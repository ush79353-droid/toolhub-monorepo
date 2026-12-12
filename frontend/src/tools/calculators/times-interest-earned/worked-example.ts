/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'TIE ratio from EBIT and interest',
  inputs: {
    ebit: 50_000,
    totalInterest: 10_000,
  },
  outputs: {
    ratio: 5,
    display: '5.00',
  },
  prose:
    'With EBIT of 50,000 and total interest of 10,000, the times interest earned ratio is 5.00.',
} as const;
