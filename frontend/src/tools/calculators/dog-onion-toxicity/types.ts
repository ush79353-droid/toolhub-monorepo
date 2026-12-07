export interface DogOnionToxicityInput {
  weightKg: string;
  consumedGrams: string;
}

export type OnionRisk = 'below_toxic' | 'at_or_above_toxic';

export interface DogOnionToxicityResult {
  weightKg: number;
  consumedGrams: number;
  toxicDoseGrams: number;
  seriousToxicityGrams: number;
  risk: OnionRisk;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DogOnionToxicityFieldErrors = Partial<
  Record<keyof DogOnionToxicityInput | 'form', string>
>;

export function createDefaultInput(): DogOnionToxicityInput {
  return { weightKg: '', consumedGrams: '' };
}

export function createEmptyInput(): DogOnionToxicityInput {
  return createDefaultInput();
}
