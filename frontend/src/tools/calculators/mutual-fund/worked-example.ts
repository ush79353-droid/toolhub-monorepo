/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly SIP for one year at 12%',
  inputs: {
    mode: 'sip' as const,
    investmentAmount: 1000,
    expectedAnnualReturnPercent: 12,
    years: 1,
    months: 0,
    currency: 'PKR' as const,
  },
  outputs: {
    periods: 12,
    maturityValue: 12682.5,
    formattedMaturityValue: '12,682.50',
  },
  prose:
    'A monthly SIP of 1000 at 12% annual return for 1 year (12 periods) matures to 12,682.50.',
} as const;
