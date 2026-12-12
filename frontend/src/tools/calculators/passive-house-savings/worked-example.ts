/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '120 m² house with 100 PKR/m³ gas',
  inputs: {
    sizeM2: 120,
    gasPricePkrPerM3: 100,
    gasToKwh: 10,
    regularConstrPerM2: 50000,
    regularEnergyPerM2: 110,
    efficientExtraPct: 9,
    efficientEnergyPerM2: 22.5,
    passiveExtraPct: 15,
    passiveEnergyPerM2: 15,
  },
  outputs: {
    regularHeatingCostPkrPerYear: 132000,
    passiveHeatingCostPkrPerYear: 18000,
    passiveAnnualSavingsPkr: 114000,
    passiveBuildingCostPkr: 6900000,
    passiveBreakEvenYears: 7.89,
  },
  prose:
    'A 120 m² house at 100 PKR/m³ gas saves about 114,000 PKR/year with a passive build, with a modeled break-even of about 7.89 years.',
} as const;
