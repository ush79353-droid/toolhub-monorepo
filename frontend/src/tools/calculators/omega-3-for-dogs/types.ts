export type Omega3DogPurpose =
  | 'nrc'
  | 'nrcUpper'
  | 'hyperlipidemia'
  | 'kidney'
  | 'cardio'
  | 'osteo'
  | 'inflammatory'
  | 'custom';

export const OMEGA3_PURPOSE_DOSE_MG: Record<
  Exclude<Omega3DogPurpose, 'custom'>,
  number
> = {
  nrc: 30,
  nrcUpper: 370,
  hyperlipidemia: 120,
  kidney: 140,
  cardio: 115,
  osteo: 310,
  inflammatory: 125,
};

export interface Omega3ForDogsInput {
  weightKg: string;
  purpose: Omega3DogPurpose;
  customDoseMg: string;
}

export interface Omega3ForDogsResult {
  metabolicWeightKg075: number;
  doseMgPerKg075: number;
  totalDoseMg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type Omega3ForDogsFieldErrors = Partial<
  Record<keyof Omega3ForDogsInput | 'form', string>
>;

export function createDefaultInput(): Omega3ForDogsInput {
  return { weightKg: '', purpose: 'nrc', customDoseMg: '30' };
}

export function createEmptyInput(): Omega3ForDogsInput {
  return { weightKg: '', purpose: 'nrc', customDoseMg: '' };
}
