/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Transaction velocity: $1.5M flow, $500k money stock',
  inputs: {
    mode: 'transactions' as const,
    solveTarget: 'velocity' as const,
    transactionSource: 'direct' as const,
    currency: 'USD' as const,
    magnitude: 'units' as const,
    period: 'year' as const,
    moneyAggregate: 'M2' as const,
    nominalTransactionValue: '1500000',
    moneySupply: '500000',
  },
  outputs: {
    velocity: 3,
    moneySupplyBase: 500000,
    numeratorBase: 1500000,
    formattedVelocity: '3 turnovers/year',
    formattedMoneySupply: '$500,000.00',
    formattedNumerator: '$1,500,000.00',
  },
  prose:
    'With $1,500,000 in nominal transactions and a $500,000 money stock, transaction velocity is 3 turnovers/year.',
} as const;