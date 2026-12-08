export interface CarryingCapacityInput {
  individualsN: string;
  changeCp: string;
  rateR: string;
}

export interface CarryingCapacityResult {
  carryingCapacityK: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CarryingCapacityFieldErrors = Partial<
  Record<keyof CarryingCapacityInput | 'form', string>
>;

export function createDefaultInput(): CarryingCapacityInput {
  return {
    individualsN: '',
    changeCp: '',
    rateR: '',
  };
}

export function createEmptyInput(): CarryingCapacityInput {
  return createDefaultInput();
}
