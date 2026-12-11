/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ATM European option: S=K=100, 1y, 5% rate, 20% vol',
  inputs: {
    stock: 100,
    strike: 100,
    timeYears: 1,
    dividendYield: 0,
    volatility: 0.2,
    riskFreeRate: 0.05,
  },
  outputs: {
    d1: 0.35000000000000003,
    d2: 0.15000000000000002,
    call: 10.450575415435083,
    put: 5.573517865506496,
    boundaryNote: null,
  },
  prose:
    'With spot and strike both 100, one year to expiry, 5% risk-free rate, zero dividends, and 20% volatility, the Black–Scholes call is about 10.4506 and the put about 5.5735.',
} as const;
