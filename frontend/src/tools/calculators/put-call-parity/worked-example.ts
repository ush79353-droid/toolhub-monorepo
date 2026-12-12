/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Solve put from call, PV(K), and spot',
  inputs: {
    call: 10,
    put: null,
    pvStrike: 95,
    spot: 100,
    solveTarget: 'put' as const,
  },
  outputs: {
    put: 5,
  },
  prose:
    'With call price 10, present value of strike 95, and spot 100, put–call parity gives a put price of 5.',
} as const;
