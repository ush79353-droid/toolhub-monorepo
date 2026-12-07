export type DogActivityId =
  | 'low'
  | 'moderate_low'
  | 'moderate_high'
  | 'high';

export interface DogCalorieInput {
  activityId: DogActivityId;
  weightKg: string;
  showFoodAmount: boolean;
  showFoodEnergy: boolean;
  energyKcalPer100g: string;
  days: string;
}

export interface DogCalorieResult {
  kcalPerDay: number;
  activityLabel: string;
  factor: number;
  gramsPerDay: number | null;
  gramsForDays: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DogCalorieFieldErrors = Partial<
  Record<keyof DogCalorieInput | 'form', string>
>;

export function createDefaultInput(): DogCalorieInput {
  return {
    activityId: 'moderate_low',
    weightKg: '',
    showFoodAmount: true,
    showFoodEnergy: false,
    energyKcalPer100g: '',
    days: '',
  };
}

export function createEmptyInput(): DogCalorieInput {
  return createDefaultInput();
}
