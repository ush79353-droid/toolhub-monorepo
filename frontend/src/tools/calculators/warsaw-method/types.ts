/** Warsaw Method — fat/protein carb-equivalent insulin estimate (educational). */

export interface WarsawMethodInput {
  fatGrams: string;
  proteinGrams: string;
  icRatio: string;
}

export interface WarsawMethodResult {
  fatCalories: number;
  proteinCalories: number;
  totalCalories: number;
  carbEquivalentGrams: number;
  fpu: number;
  insulinUnits: number;
  extendedBolusLabel: string | null;
  disclaimer: string;
}

export type WarsawMethodFieldErrors = {
  form?: string;
  fatGrams?: string;
  proteinGrams?: string;
  icRatio?: string;
};

export function createDefaultInput(): WarsawMethodInput {
  return { fatGrams: '', proteinGrams: '', icRatio: '' };
}

export function createEmptyInput(): WarsawMethodInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: WarsawMethodInput,
  b: WarsawMethodInput,
): boolean {
  return (
    a.fatGrams === b.fatGrams &&
    a.proteinGrams === b.proteinGrams &&
    a.icRatio === b.icRatio
  );
}
