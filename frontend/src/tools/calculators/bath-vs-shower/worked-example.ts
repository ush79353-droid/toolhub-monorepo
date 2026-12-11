/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '8-minute shower vs 120 L bath',
  inputs: {
    period: 'year' as const,
    currency: 'USD' as const,
    flowRateLpm: 9.5,
    durationMinutes: 8,
    showerTempC: 40,
    showersPerWeek: 7,
    bathVolumeL: 120,
    bathTempC: 40,
    bathsPerWeek: 3,
    waterPricePerM3: 2.5,
    inletTempC: 15,
    heaterType: 'electric' as const,
    heaterEfficiencyFraction: 0.9,
    heatPumpCOP: 3,
    electricityPricePerKwh: 0.15,
    gasPricePerKwh: 0.08,
    electricEmissionsKgPerKwh: 0.4,
    gasEmissionsKgPerKwh: 0.2,
  },
  outputs: {
    showerWaterLiters: 76,
    bathWaterLiters: 120,
    waterDiffPerUseL: 44,
    waterWinner: 'shower' as const,
    showerTotalCost: 0.5582,
    bathTotalCost: 0.8814,
    costDiffPerUse: 0.3232,
    costWinner: 'shower' as const,
  },
  prose:
    'An 8-minute shower at 9.5 L/min uses 76 L and about $0.5582 per use, while a 120 L bath uses 120 L and about $0.8814; the shower wins on water and cost by 44 L and $0.3232 per use.',
} as const;
