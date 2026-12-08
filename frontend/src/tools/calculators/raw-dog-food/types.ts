export type LifeStage = 'adult' | 'puppy';

export interface RawDogFoodInput {
  lifeStage: LifeStage;
  ageMonths: string;
  bodyWeightKg: string;
  customMix: boolean;
  muscle: string;
  bone: string;
  liver: string;
  organ: string;
  veggie: string;
  seeds: string;
  fruits: string;
}

export interface RawDogFoodResult {
  dailyFoodKg: number;
  massPercent: number;
  muscleKg: number;
  boneKg: number;
  liverKg: number;
  organKg: number;
  veggieKg: number;
  seedsKg: number;
  fruitsKg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RawDogFoodFieldErrors = Partial<
  Record<keyof RawDogFoodInput | 'form', string>
>;

/** Omni default diet fractions (Value=0 preset). */
export const DEFAULT_MIX = {
  muscle: '0.7',
  bone: '0.1',
  liver: '0.05',
  organ: '0.05',
  veggie: '0.07',
  seeds: '0.02',
  fruits: '0.01',
} as const;

export function createDefaultInput(): RawDogFoodInput {
  return {
    lifeStage: 'adult',
    ageMonths: '13',
    bodyWeightKg: '20',
    customMix: false,
    ...DEFAULT_MIX,
  };
}

export function createEmptyInput(): RawDogFoodInput {
  return {
    lifeStage: 'adult',
    ageMonths: '',
    bodyWeightKg: '',
    customMix: false,
    ...DEFAULT_MIX,
  };
}
