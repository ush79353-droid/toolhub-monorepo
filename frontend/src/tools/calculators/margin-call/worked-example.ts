/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Futures account below maintenance margin',
  inputs: {
    initialDeposit: 5000,
    initialMarginPerContract: 2000,
    maintenanceMarginPerContract: 1500,
    numberOfContracts: 2,
    activeProfitLoss: -2500,
  },
  outputs: {
    totalInitialMargin: 4000,
    totalMaintenanceMargin: 3000,
    accountEquity: 2500,
    marginExcess: -500,
    isMarginCall: true,
  },
  prose:
    'With a 5000 deposit, 2 contracts at 1500 maintenance each, and a loss of 2500, equity is 2500 against 3000 maintenance (excess -500), so a margin call is triggered.',
} as const;
