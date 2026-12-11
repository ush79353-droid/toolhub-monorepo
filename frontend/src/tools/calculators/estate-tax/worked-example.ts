/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2026 federal estate tax above the BEA',
  inputs: {
    residence: 10_000_000,
    investments: 8_000_000,
    savings: 2_000_000,
    vehicles: 0,
    retirement: 0,
    lifeInsurance: 1_000_000,
    otherAssets: 0,
    debts: 0,
    funeralAdmin: 0,
    charitable: 0,
    stateDeathTaxes: 0,
    taxFreeLifetimeGifts: 50_000,
  },
  outputs: {
    grossEstate: 21000000,
    allowableDeductions: 0,
    taxableEstate: 21000000,
    basicExclusionAmount: 15000000,
    applicableCreditAmount: 5945800,
    tentativeTax: 8345800,
    estimatedFederalEstateTax: 2400000,
    taxFreeLifetimeGifts: 50000,
    taxYear: 2026,
    formattedGrossEstate: '21,000,000.00',
    formattedAllowableDeductions: '0.00',
    formattedTaxableEstate: '21,000,000.00',
    formattedBasicExclusion: '15,000,000.00',
    formattedFederalEstateTax: '2,400,000.00',
  },
  prose:
    'A $21,000,000.00 taxable estate in 2026 (BEA $15,000,000.00) has an estimated federal estate tax of $2,400,000.00.',
} as const;
