/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'FX carry trade over 180 days',
  inputs: {
    initialExchangeRate: 0.85,
    futureExchangeRate: 0.83,
    days: 180,
    lendingInterestRate: 0.06,
    borrowingInterestRate: 0.02,
    amountInvested: 5000,
    dayCountBasis: 365,
  },
  outputs: {
    spotRateDifferentialPercent: 2.4096385542168752,
    lendingPeriodReturn: 0.029589041095890407,
    borrowingPeriodCost: 0.009863013698630137,
    netInterestDifferential: 0.01972602739726027,
    investmentProceeds: 5271.992077900643,
    borrowingRepayment: 5049.315068493151,
    carryTradeProfit: 222.67700940749273,
    totalReturn: 0.04453540188149855,
    approximateReturn: 0.04382241293942902,
  },
  prose:
    'Borrowing 5000 for 180 days at 2% while lending at 6% with FX from 0.85 to 0.83 yields about 222.68 profit (≈4.45% total return on a 365-day basis).',
} as const;
