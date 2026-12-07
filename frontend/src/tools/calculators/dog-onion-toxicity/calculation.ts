/**
 * Omni Dog Onion Toxicity.
 * toxicDose_g = weight_kg × 2.5 (= (weight/20)*50) ≈ 0.25% body mass
 * seriousToxicity_g = weight_kg × 5 ≈ 0.5% body mass
 * Risk UI: consumed < toxic → below; else at/above toxic threshold.
 * https://www.omnicalculator.com/biology/dog-onion-toxicity
 */

import type { DogOnionToxicityResult } from './types';

export const TOXIC_G_PER_KG = 2.5;
export const SERIOUS_G_PER_KG = 5;

export const SOURCE_NOTE =
  'Omni: toxic ≈ 0.25% body weight (2.5 g/kg); serious ≈ 0.5% (5 g/kg). Onions share allium toxins with garlic/chives/leeks.';

export const DISCLAIMER =
  'Emergency educational screen only — not a diagnosis. Contact a veterinarian or animal poison hotline for any onion/allium ingestion. US ASPCA APCC: (888) 426-4435 (fee may apply).';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateDogOnionToxicity(input: {
  weightKg: number;
  consumedGrams: number;
}): DogOnionToxicityResult {
  const { weightKg, consumedGrams } = input;
  if (!(weightKg > 0) || !Number.isFinite(weightKg)) {
    throw new Error("Dog weight must be greater than 0.");
  }
  if (!(consumedGrams >= 0) || !Number.isFinite(consumedGrams)) {
    throw new Error('Consumed amount cannot be negative.');
  }

  const toxicDoseGrams = weightKg * TOXIC_G_PER_KG;
  const seriousToxicityGrams = weightKg * SERIOUS_G_PER_KG;
  const risk =
    toxicDoseGrams >= consumedGrams ? 'below_toxic' : 'at_or_above_toxic';

  const interpretation =
    risk === 'below_toxic'
      ? `Consumed ${round(consumedGrams, 2)} g is below the ${round(toxicDoseGrams, 2)} g toxic threshold for this weight — still contact a vet if unsure.`
      : `Consumed ${round(consumedGrams, 2)} g meets/exceeds the ${round(toxicDoseGrams, 2)} g toxic threshold (serious ≈ ${round(seriousToxicityGrams, 2)} g) — seek veterinary help now.`;

  return {
    weightKg: round(weightKg, 6),
    consumedGrams: round(consumedGrams, 4),
    toxicDoseGrams: round(toxicDoseGrams, 4),
    seriousToxicityGrams: round(seriousToxicityGrams, 4),
    risk,
    interpretation,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
