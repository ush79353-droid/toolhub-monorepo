export interface BenadrylDosageCatsInput {
  weightKg: string;
}

export interface BenadrylDosageCatsResult {
  doseMg: number;
  liquidMl: number;
  tablets25mg: number;
  chewables12_5mg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BenadrylDosageCatsFieldErrors = Partial<
  Record<keyof BenadrylDosageCatsInput | 'form', string>
>;

export function createDefaultInput(): BenadrylDosageCatsInput {
  return { weightKg: '' };
}

export function createEmptyInput(): BenadrylDosageCatsInput {
  return createDefaultInput();
}
