/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$201M jackpot, 52% lump sum, single filer in Florida',
  inputs: {
    jackpot: 201_000_000,
    annuityRatePercent: 5,
    filingStatus: 'single' as const,
    state: 'FL' as const,
    lumpSumPercent: 52,
  },
  outputs: {
    grossLumpSum: 104520000,
    lumpSumGrossPayout: 104520000,
    lumpSumFederalTax: 38623870.25,
    lumpSumStateTax: 0,
    lumpSumTotalTax: 38623870.25,
    lumpSumNetPayout: 65896129.75,
    annuityFirstPayment: 3025338.451135589,
    annuityLastPayment: 12452703.286795799,
    annuityGrossPayout: 201000000,
    annuityFederalTax: 72914107.49999994,
    annuityNetPayout: 128085892.49999988,
  },
  prose:
    'A $201,000,000 Mega Millions jackpot at 52% cash yields a $104,520,000 lump sum; for a single Florida filer the estimated net is $65,896,129.75 after $38,623,870.25 federal tax (no state tax).',
} as const;
