/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Home loan EMI for a 20-year term',
  inputs: {
    principal: 1000000,
    annualRatePercent: 8.5,
    term: 20,
    termUnit: 'yrs' as const,
  },
  outputs: {
    paymentCount: 240,
    emi: 8678.232333655342,
    totalPayable: 2082775.760077282,
    totalInterest: 1082775.760077282,
    formattedEmi: '8,678.23',
    formattedTotalPayable: '2,082,775.76',
    formattedTotalInterest: '1,082,775.76',
  },
  prose:
    'A principal of 1,000,000 at 8.5% for 20 years has an EMI of 8,678.23, with total payable 2,082,775.76 and total interest 1,082,775.76.',
} as const;
