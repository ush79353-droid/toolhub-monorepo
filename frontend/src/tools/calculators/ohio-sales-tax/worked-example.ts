/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$100 purchase in Ohio ZIP 43215',
  inputs: {
    purchaseAmount: 100,
    zipCode: '43215',
  },
  outputs: {
    rateUnavailable: true as const,
    purchaseAmount: 100,
    zipCode: '43215',
    formattedPurchaseAmount: '100.00',
    unavailableMessage:
      'A verified Ohio ZIP-to-tax-rate table is not available in this project. Combined state, county, and transit rates vary by jurisdiction and cannot be invented from ZIP alone. Taxable-product exemptions and special rules are also not determined by purchase amount and ZIP.',
  },
  prose:
    'A $100 purchase in Ohio ZIP 43215 validates as an Ohio ZIP, but the combined sales tax rate remains unavailable because this project has no verified ZIP-to-rate table.',
} as const;
