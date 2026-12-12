/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Wilder RSI period 5 on six closes',
  inputs: {
    closingPrices: [100, 102, 101, 104, 103, 106],
    period: 5,
    method: 'wilder' as const,
  },
  outputs: {
    rsi: 80,
    averageGain: 1.6,
    averageLoss: 0.4,
    relativeStrength: 4,
    status: 'valid',
    formatted: '80.00',
  },
  prose:
    'With closing prices 100, 102, 101, 104, 103, 106 and a Wilder period of 5, RSI is 80.00 (average gain 1.6, average loss 0.4).',
} as const;
