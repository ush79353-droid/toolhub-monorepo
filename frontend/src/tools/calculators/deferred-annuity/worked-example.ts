/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '15-year deferral then 20-year withdrawals',
  inputs: {
    knowMode: 'withdraw_amount' as const,
    deferralMonths: 180,
    lumpSum: 20000,
    monthlyContribution: 500,
    accumulationRatePercent: 1.5,
    payoutRatePercent: 1.5,
    withdrawalMonths: 240,
    fixedWithdrawal: 0,
    startDateIso: '2024-11-16',
    deferralEndIso: '2039-11-16',
  },
  outputs: {
    balanceAtFirstWithdrawal: 125901.64226197306,
    monthlyWithdrawal: 607.5325944421421,
    totalWithdrawal: 145807.8226661141,
    totalContribution: 90000,
    totalReturn: 35807.82266611411,
    numberOfWithdrawals: 240,
    lastWithdrawalDateIso: '2059-11-16',
    deferralMonths: 180,
  },
  prose:
    'After 180 months of deferral with a 20,000 lump sum and 500 monthly contributions at 1.5%, the balance is about 125,901.64 and supports 240 monthly withdrawals of about 607.53.',
} as const;
