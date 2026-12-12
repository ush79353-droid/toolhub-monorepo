/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$281M Powerball jackpot, 52% lump sum, single filer in Florida',
  inputs: {
    jackpot: 281_000_000,
    lumpSumPercent: 52,
    filingStatus: 'single' as const,
    state: 'FL' as const,
  },
  outputs: {
    taxYear: 2025,
    advertisedJackpot: 281000000,
    lumpSumPercent: 52,
    stateName: 'Florida',
    annuityGrowthPercent: 5,
    lumpSumGross: 146120000,
    lumpSumFederalWithholding: 35068800,
    lumpSumFederalTax: 54015870.25,
    lumpSumStateTax: 0,
    lumpSumTotalTax: 54015870.25,
    lumpSumNet: 92104129.75,
    annuityGross: 281000000,
    annuityFederalTax: 102514107.49999993,
    annuityStateTax: 0,
    annuityNet: 178485892.49999985,
    annuityFirstPayment: 4229453.257557714,
    annuityLastPayment: 17409003.10243592,
    annualPaymentsLength: 30,
  },
  prose:
    'A $281,000,000 Powerball jackpot with a 52% cash option yields a $146,120,000 gross lump sum; for a single Florida filer the estimated net lump sum is $92,104,129.75 after federal tax.',
} as const;
