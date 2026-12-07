import { calculateFcr } from './calculation';
import type { FcrFieldErrors, FcrInput, FcrResult } from './types';

export interface FcrValidation {
  isValid: boolean;
  errors: FcrFieldErrors;
  result: FcrResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateFcrInput(input: FcrInput): FcrValidation {
  const feed = parseNum(input.totalFeedKg);
  if (feed.blank) return { isValid: false, errors: {}, result: null };
  if (feed.invalid || feed.value === null || !(feed.value > 0)) {
    return {
      isValid: false,
      errors: { totalFeedKg: 'Enter positive total feed (kg).' },
      result: null,
    };
  }

  const start = parseNum(input.startingWeightKg);
  const end = parseNum(input.finalWeightKg);
  const milk = parseNum(input.milkWeightKg);
  const eggsW = parseNum(input.eggsWeightKg);
  const nEggs = parseNum(input.numEggs);
  const bought = parseNum(input.weightBoughtKg);
  const cost = parseNum(input.costPerKg);
  const feedEcon = parseNum(input.totalFeedEconomicKg);
  const animalsW = parseNum(input.totalAnimalsWeightKg);
  const byProd = parseNum(input.byProductsWeightKg);
  const feedTech = parseNum(input.totalFeedTechnicalKg);
  const nAnimals = parseNum(input.numAnimals);

  try {
    const result = calculateFcr({
      totalFeedKg: feed.value,
      productType: input.productType,
      startingWeightKg: start.blank ? null : start.value,
      finalWeightKg: end.blank ? null : end.value,
      milkWeightKg: milk.blank ? null : milk.value,
      eggsWeightKg: eggsW.blank ? null : eggsW.value,
      numEggs: nEggs.blank ? null : nEggs.value,
      weightBoughtKg:
        bought.blank || cost.blank ? null : bought.value,
      costPerKg: bought.blank || cost.blank ? null : cost.value,
      totalFeedEconomicKg:
        input.showEconomic && !feedEcon.blank ? feedEcon.value : null,
      totalAnimalsWeightKg:
        input.showEconomic && !animalsW.blank ? animalsW.value : null,
      byProductsWeightKg:
        input.showEconomic && !byProd.blank ? byProd.value : null,
      totalFeedTechnicalKg:
        input.showTechnical && !feedTech.blank ? feedTech.value : null,
      numAnimals: input.showTechnical && !nAnimals.blank ? nAnimals.value : null,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
