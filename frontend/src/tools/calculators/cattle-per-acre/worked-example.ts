/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Stocking rate for one acre of good pasture',
  inputs: {
    cattleTypeId: 'cow_1000' as const,
    customAnimalUnits: null,
    pastureAcres: 1,
    forageMode: 'estimate' as const,
    precipitationId: 'p350_450' as const,
    conditionId: 'good' as const,
    manualAumPerAc: null,
    utilizationPercent: 50,
  },
  outputs: {
    estimatedAumPerAc: 0.8,
    estimatedKgPerAc: 335.66,
    monthlyForageKgPerAc: 167.83,
    totalForageKg: 167.83,
    totalForageAum: 0.4044,
    totalCattle: 0.4044,
    cattlePerAc: 0.4044,
    animalUnits: 1,
    interpretation:
      '0.4044 cattle/ac from 0.8 AUM/ac × 50% util ÷ 1 AU.',
  },
  prose:
    'On 1 acre of good pasture (350–450 mm precip) at 50% utilization, a 1000-lb cow stocks at 0.4044 cattle/ac.',
} as const;
