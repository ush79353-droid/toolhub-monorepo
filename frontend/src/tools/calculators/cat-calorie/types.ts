export type CatConditionId =
  | 'neutered_adult'
  | 'intact_adult'
  | 'weight_loss'
  | 'weight_gain'
  | 'kitten_0_4'
  | 'kitten_4_adult';

export interface CatCalorieInput {
  weightKg: string;
  conditionId: CatConditionId;
  showCoefficients: boolean;
}

export interface CatCalorieResult {
  restingEnergyKcal: number;
  maintenanceEnergyKcal: number;
  coefficient: number;
  conditionLabel: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CatCalorieFieldErrors = Partial<
  Record<'weightKg' | 'form', string>
>;

export function createDefaultInput(): CatCalorieInput {
  return {
    weightKg: '',
    conditionId: 'neutered_adult',
    showCoefficients: false,
  };
}

export function createEmptyInput(): CatCalorieInput {
  return createDefaultInput();
}
