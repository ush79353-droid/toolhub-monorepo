export interface PineStrawInput {
  lengthFt: string;
  widthFt: string;
  coverageSqFtPerBale: string;
}

export interface PineStrawResult {
  areaSqFt: number;
  balesNeeded: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PineStrawFieldErrors = Partial<
  Record<keyof PineStrawInput | 'form', string>
>;

export function createDefaultInput(): PineStrawInput {
  return { lengthFt: '', widthFt: '', coverageSqFtPerBale: '40' };
}

export function createEmptyInput(): PineStrawInput {
  return { lengthFt: '', widthFt: '', coverageSqFtPerBale: '' };
}
