/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'China shipment: 5% + 20% on 10 units at 800',
  inputs: {
    mode: 'product' as const,
    currency: 'USD' as const,
    category: 'other' as const,
    productPreset: 'custom' as const,
    countryCode: 'CN' as const,
    unitCustomsValue: '800',
    quantity: '10',
    baseTariffRate: '5',
    additionalTariffRate: '20',
    assumeAdditiveStacking: true,
    shippingCost: '250',
    insuranceCost: '50',
    otherFees: '0',
    htsusCode: '',
    retailPrice: '1000',
    passThroughPercent: '60',
  },
  outputs: {
    totalCustomsValue: 8000,
    baseDuty: 400,
    additionalDuty: 1600,
    totalTariff: 2000,
    combinedTariffRate: 25,
    tariffInclusiveValue: 10000,
    estimatedLandedCost: 10300,
    landedCostPerUnit: 1030,
    consumerPriceIncrease: 120,
    newRetailPrice: 1120,
  },
  prose:
    'Ten units at 800 customs value with 5% + 20% additive tariffs, 250 shipping, and 50 insurance land at 10,300 total (1,030 per unit).',
} as const;
