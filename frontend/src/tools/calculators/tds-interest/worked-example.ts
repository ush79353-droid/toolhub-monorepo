/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Late TDS deduction interest (s.201(1A)(i))',
  inputs: {
    taxAmount: 10000,
    transactionDate: '2024-01-15',
    deductionDate: '2024-03-20',
  },
  outputs: {
    months: 3,
    interest: 300,
  },
  prose:
    'With ₹10,000 TDS deductible on 15 Jan 2024 but deducted on 20 Mar 2024 (3 inclusive months), interest under s.201(1A)(i) at 1% per month is ₹300.',
} as const;
