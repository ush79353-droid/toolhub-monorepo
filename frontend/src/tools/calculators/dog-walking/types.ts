export type WalkingPace = 'leisurely' | 'brisk';

export type PlayActivity = 'none' | 'fetch' | 'tug-of-war';

export type WeightUnit = 'kg' | 'lb';

export interface DogWalkingBenefitsInput {
  pace: WalkingPace;
  walkHours: string;
  walkMinutes: string;
  weight: string;
  weightUnit: WeightUnit;
  playActivity: PlayActivity;
  playHours: string;
  playMinutes: string;
}

export interface DogWalkingBenefitsResult {
  caloriesPerDay: number;
  caloriesPerWeek: number;
  caloriesPerMonth: number;
  caloriesPerYear: number;
  formattedCaloriesPerDay: string;
  formattedCaloriesPerWeek: string;
  formattedCaloriesPerMonth: string;
  formattedCaloriesPerYear: string;
  walkMinutesPerDay: number;
  annualHoursOutside: number;
  formattedAnnualHoursOutside: string;
  dailyDurationLabel: string;
  walkMet: number;
  playMet: number | null;
  playMinutes: number;
  disclaimer: string;
}

export type DogWalkingBenefitsFieldErrors = {
  form?: string;
  weight?: string;
  walkHours?: string;
  walkMinutes?: string;
  playHours?: string;
  playMinutes?: string;
};

export function createDefaultInput(): DogWalkingBenefitsInput {
  return {
    pace: 'leisurely',
    walkHours: '1',
    walkMinutes: '30',
    weight: '',
    weightUnit: 'kg',
    playActivity: 'none',
    playHours: '0',
    playMinutes: '0',
  };
}

export function createEmptyInput(): DogWalkingBenefitsInput {
  return {
    pace: 'leisurely',
    walkHours: '',
    walkMinutes: '',
    weight: '',
    weightUnit: 'kg',
    playActivity: 'none',
    playHours: '',
    playMinutes: '',
  };
}

export function inputsEqual(
  a: DogWalkingBenefitsInput,
  b: DogWalkingBenefitsInput,
): boolean {
  return (
    a.pace === b.pace &&
    a.walkHours === b.walkHours &&
    a.walkMinutes === b.walkMinutes &&
    a.weight === b.weight &&
    a.weightUnit === b.weightUnit &&
    a.playActivity === b.playActivity &&
    a.playHours === b.playHours &&
    a.playMinutes === b.playMinutes
  );
}