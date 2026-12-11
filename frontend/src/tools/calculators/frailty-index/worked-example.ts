/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Five deficits of forty measured',
  inputs: {
    present: 5,
    measured: 40,
  },
  outputs: {
    frailtyIndex: 0.125,
    formattedFrailtyIndex: '0.125',
    formattedPercent: '12.5%',
    deficitsPresent: 5,
    deficitsMeasured: 40,
  },
  prose:
    'With 5 deficits present out of 40 measured, the frailty index is 0.125 (12.5%).',
} as const;
