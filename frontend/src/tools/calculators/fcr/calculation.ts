/**
 * Omni Feed Conversion Ratio (FCR).
 * Meat: FCR = total_feed / (final − starting)
 * Milk: FCR = total_feed / milk_weight
 * Eggs (by weight): FCR = total_feed / eggs_weight
 * Eggs (by count): FCR = (total_feed × 12) / numEggs
 * Cost: total_cost = cost_per_kg × weight_bought
 * Expected return (meat) = weight_bought / fcr_meat
 * Economic FCR = total_feed_economic / (animals − byproducts)
 * Technical FCR = total_feed_technical / num_animals
 * https://www.omnicalculator.com/biology/fcr
 */

import type { FcrProductType, FcrResult } from './types';

export const SOURCE_NOTE =
  'Omni FCR: meat feed÷gain; milk/eggs feed÷product; cost×bought; economic/technical variants.';

export const DISCLAIMER =
  'Farm performance estimate only — not a financial or veterinary guarantee.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateFcr(input: {
  totalFeedKg: number;
  productType: FcrProductType;
  startingWeightKg?: number | null;
  finalWeightKg?: number | null;
  milkWeightKg?: number | null;
  eggsWeightKg?: number | null;
  numEggs?: number | null;
  weightBoughtKg?: number | null;
  costPerKg?: number | null;
  totalFeedEconomicKg?: number | null;
  totalAnimalsWeightKg?: number | null;
  byProductsWeightKg?: number | null;
  totalFeedTechnicalKg?: number | null;
  numAnimals?: number | null;
}): FcrResult {
  const { totalFeedKg, productType } = input;
  if (!(totalFeedKg > 0) || !Number.isFinite(totalFeedKg)) {
    throw new Error('Total feed consumed must be a positive number of kg.');
  }

  let fcr: number;
  let fcrLabel: string;
  let totalProductKg: number | null = null;

  if (productType === 'meat') {
    const start = input.startingWeightKg;
    const end = input.finalWeightKg;
    if (start == null || end == null || !(end > start)) {
      throw new Error('Final weight must be greater than initial weight.');
    }
    totalProductKg = end - start;
    fcr = totalFeedKg / totalProductKg;
    fcrLabel = 'FCR (meat)';
  } else if (productType === 'milk') {
    const milk = input.milkWeightKg;
    if (milk == null || !(milk > 0)) {
      throw new Error('Milk weight must be a positive number of kg.');
    }
    totalProductKg = milk;
    fcr = totalFeedKg / milk;
    fcrLabel = 'FCR (milk)';
  } else {
    const eggsW = input.eggsWeightKg;
    const nEggs = input.numEggs;
    if (eggsW != null && eggsW > 0) {
      totalProductKg = eggsW;
      fcr = totalFeedKg / eggsW;
      fcrLabel = 'FCR (eggs by weight)';
    } else if (nEggs != null && nEggs > 0) {
      fcr = (totalFeedKg * 12) / nEggs;
      fcrLabel = 'FCR (eggs by dozen)';
    } else {
      throw new Error('Enter egg weight (kg) or number of eggs.');
    }
  }

  let totalCostFeed: number | null = null;
  let expectedReturnKg: number | null = null;
  if (
    input.weightBoughtKg != null &&
    input.costPerKg != null &&
    input.weightBoughtKg > 0 &&
    input.costPerKg >= 0
  ) {
    totalCostFeed = input.costPerKg * input.weightBoughtKg;
    expectedReturnKg = input.weightBoughtKg / fcr;
  }

  let economicFcr: number | null = null;
  if (
    input.totalFeedEconomicKg != null &&
    input.totalAnimalsWeightKg != null &&
    input.byProductsWeightKg != null
  ) {
    const slaughtered =
      input.totalAnimalsWeightKg - input.byProductsWeightKg;
    if (!(slaughtered > 0) || !(input.totalFeedEconomicKg > 0)) {
      throw new Error('Economic FCR needs positive feed and slaughtered weight.');
    }
    economicFcr = input.totalFeedEconomicKg / slaughtered;
  }

  let technicalFcr: number | null = null;
  if (input.totalFeedTechnicalKg != null && input.numAnimals != null) {
    if (!(input.numAnimals > 0) || !(input.totalFeedTechnicalKg > 0)) {
      throw new Error('Technical FCR needs positive feed and animal count.');
    }
    technicalFcr = input.totalFeedTechnicalKg / input.numAnimals;
  }

  return {
    productType,
    totalProductKg: totalProductKg == null ? null : round(totalProductKg, 4),
    fcr: round(fcr, 4),
    fcrLabel,
    totalCostFeed: totalCostFeed == null ? null : round(totalCostFeed, 4),
    expectedReturnKg:
      expectedReturnKg == null ? null : round(expectedReturnKg, 4),
    economicFcr: economicFcr == null ? null : round(economicFcr, 4),
    technicalFcr: technicalFcr == null ? null : round(technicalFcr, 4),
    interpretation: `${fcrLabel} ≈ ${round(fcr, 3)}${
      totalCostFeed != null
        ? `; feed cost ≈ ${round(totalCostFeed, 2)}, expected return ≈ ${round(expectedReturnKg!, 2)} kg`
        : ''
    }.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
