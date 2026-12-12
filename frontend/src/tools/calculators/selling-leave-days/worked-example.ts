/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly salary leave payout',
  inputs: {
    frequency: 'monthly' as const,
    basePay: 60000,
    leaveDays: 5,
  },
  outputs: {
    dailyPay: 2769.230769230769,
    payout: 13846.153846153846,
  },
  prose:
    'A monthly base pay of 60,000 for 5 leave days yields a daily pay of 2769.230769230769 and a payout of 13846.153846153846.',
} as const;
