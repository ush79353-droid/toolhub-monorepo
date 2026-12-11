/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Herd mortality from 200 open to 182 close',
  inputs: {
    openingStock: 200,
    newborns: 0,
    animalsSold: 0,
    closingStock: 182,
    diseaseCases: 53,
    diseaseDeaths: 18,
  },
  outputs: {
    availableStock: 200,
    deaths: 18,
    mortalityRatePercent: 9,
    cumulativeMortality: 0.0989011,
    caseMortalityPercent: 33.962264,
    interpretation: 'Deaths 18; mortality 9% of available stock; cumulative 0.098901.',
  },
  prose:
    'With opening stock 200 and closing stock 182 (no births or sales), there are 18 deaths for a 9% mortality rate.',
} as const;
