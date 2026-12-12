/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '4 people, 14 days, 10% tariff with 75% pass-through',
  inputs: {
    mode: 'rolls-needed' as const,
    people: '4',
    usageLevel: 'custom' as const,
    customUsageKind: 'sheets-per-day' as const,
    customSheetsPerPersonPerDay: '20',
    daysToCalculate: '14',
    sheetsPerRoll: '200',
    rollsPerPack: '18',
    includeTariff: true,
    baselinePricePerPack: '12',
    customsValuePerPack: '8',
    tariffRatePercent: '10',
    tariffPassThroughPercent: '75',
  },
  outputs: {
    rollsRequired: 6,
    packsRequired: 1,
    tariffAmountPerPack: 0.8,
    estimatedConsumerIncreasePerPack: 0.6000000000000001,
    adjustedPricePerPack: 12.6,
    totalCostBeforeTariff: 12,
    totalCostAfterTariff: 12.6,
    additionalHouseholdCost: 0.5999999999999996,
  },
  prose:
    'Four people using 20 sheets/day for 14 days need 6 rolls (1 pack); a 10% duty on $8 customs value with 75% pass-through raises pack price from $12.00 to $12.60.',
} as const;
