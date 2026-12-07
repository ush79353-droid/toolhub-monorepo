/**
 * Omni Dog Raisin Toxicity.
 * toxic_amount_kg = 0.0028 × weight_kg  (= 2.8 g/kg)
 * count = raisins_per_gram × toxic_amount_kg × 1000
 * Size factors: Small 2, Standard 1, Jumbo 0.6666 raisins/g
 * https://www.omnicalculator.com/biology/dog-raisin-toxicity
 */

import type { DogRaisinToxicityResult, RaisinSizeId } from './types';

export const TOXIC_KG_PER_KG_BODY = 0.0028;

export const RAISIN_SIZES: ReadonlyArray<{
  id: RaisinSizeId;
  label: string;
  raisinsPerGram: number;
}> = [
  { id: 'small', label: 'Small', raisinsPerGram: 2 },
  { id: 'standard', label: 'Standard', raisinsPerGram: 1 },
  { id: 'jumbo', label: 'Jumbo', raisinsPerGram: 0.6666 },
];

export const SOURCE_NOTE =
  'Omni: toxic mass ≈ 0.0028 × body weight (kg); raisin count = size_factor × toxic_kg × 1000.';

export const DISCLAIMER =
  'Suggestion only — not medical advice. Any grape/raisin ingestion warrants immediate veterinary contact. US ASPCA APCC: (888) 426-4435 (fee may apply).';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateDogRaisinToxicity(input: {
  weightKg: number;
  raisinSize: RaisinSizeId;
}): DogRaisinToxicityResult {
  const { weightKg, raisinSize } = input;
  if (!(weightKg > 0) || !Number.isFinite(weightKg)) {
    throw new Error('Dog weight must be a positive number of kilograms.');
  }
  const size = RAISIN_SIZES.find((s) => s.id === raisinSize);
  if (!size) throw new Error('Select a raisin size.');

  const toxicAmountKg = TOXIC_KG_PER_KG_BODY * weightKg;
  const toxicAmountGrams = toxicAmountKg * 1000;
  const approximateRaisinCount =
    size.raisinsPerGram * toxicAmountKg * 1000;

  return {
    weightKg: round(weightKg, 6),
    raisinSize: size.id,
    raisinSizeLabel: size.label,
    toxicAmountKg: round(toxicAmountKg, 6),
    toxicAmountGrams: round(toxicAmountGrams, 4),
    approximateRaisinCount: round(approximateRaisinCount, 4),
    interpretation: `Toxic mass ≈ ${round(toxicAmountGrams, 2)} g (~${round(approximateRaisinCount, 1)} ${size.label.toLowerCase()} raisins). Any ingestion needs veterinary advice.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
