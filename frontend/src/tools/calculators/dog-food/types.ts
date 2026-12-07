export type DogFoodTypeId =
  | 'puppy_young'
  | 'puppy_older'
  | 'inactive'
  | 'neutered'
  | 'intact'
  | 'weight_loss'
  | 'weight_gain'
  | 'work_light'
  | 'work_moderate'
  | 'work_heavy'
  | 'senior';

export interface DogFoodInput {
  typeId: DogFoodTypeId;
  weightKg: string;
  showFeeding: boolean;
  caloriesPerCup: string;
}

export interface DogFoodResult {
  restingCalories: number;
  totalCalories: number;
  factor: number;
  typeLabel: string;
  cupsPerDay: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DogFoodFieldErrors = Partial<
  Record<keyof DogFoodInput | 'form', string>
>;

export function createDefaultInput(): DogFoodInput {
  return {
    typeId: 'intact',
    weightKg: '',
    showFeeding: false,
    caloriesPerCup: '',
  };
}

export function createEmptyInput(): DogFoodInput {
  return createDefaultInput();
}
