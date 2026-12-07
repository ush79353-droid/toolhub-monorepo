export interface BenadrylDosageDogsInput {
  weightKg: string;
}

export interface BenadrylDosageDogsResult {
  doseMg: number;
  liquidMl: number;
  tablets25mg: number;
  chewables12_5mg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BenadrylDosageDogsFieldErrors = Partial<
  Record<keyof BenadrylDosageDogsInput | 'form', string>
>;

export function createDefaultInput(): BenadrylDosageDogsInput {
  return { weightKg: '' };
}

export function createEmptyInput(): BenadrylDosageDogsInput {
  return createDefaultInput();
}
