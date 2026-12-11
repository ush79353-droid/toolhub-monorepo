/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two-year FCFF DCF valuation',
  inputs: {
    firstFcff: 100,
    secondFcff: 110,
    cash: 50,
    outstandingDebt: 20,
    growthPercent: 3,
    waccPercent: 10,
    outstandingShares: 10,
    currency: 'USD' as const,
  },
  outputs: {
    method: 'fcff' as const,
    currency: 'USD' as const,
    enterpriseValue: 1519.4805194805192,
    equityValue: 1549.4805194805192,
    estimatedShareValue: 154.94805194805193,
    outstandingShares: 10,
    formattedEnterpriseValue: '1,519.48',
    formattedEquityValue: '1,549.48',
    formattedShareValue: '154.95',
  },
  prose:
    'With FCFF of 100 then 110, 3% growth, 10% WACC, cash 50, debt 20, and 10 shares, the FCFF DCF enterprise value is 1,519.48 and the estimated share value is 154.95.',
} as const;
