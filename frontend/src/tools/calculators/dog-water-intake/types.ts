export type DogWaterActivity = 'low' | 'medium' | 'high';

export interface DogWaterIntakeInput {
  weightKg: string;
  activity: DogWaterActivity;
}

export interface DogWaterIntakeResult {
  weightKg: number;
  activity: DogWaterActivity;
  activityFactorMlPerKg: number;
  dailyWaterMl: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DogWaterIntakeFieldErrors = Partial<
  Record<keyof DogWaterIntakeInput | 'form', string>
>;

export function createDefaultInput(): DogWaterIntakeInput {
  return { weightKg: '', activity: 'medium' };
}

export function createEmptyInput(): DogWaterIntakeInput {
  return createDefaultInput();
}
