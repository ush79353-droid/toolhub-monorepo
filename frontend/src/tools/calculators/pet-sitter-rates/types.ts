export interface PetSitterRatesInput {
  hoursSitting: string;
  daysOfCare: string;
  petSittingCost: string;
}

export interface PetSitterRatesResult {
  petSittingRate: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PetSitterRatesFieldErrors = Partial<
  Record<keyof PetSitterRatesInput | 'form', string>
>;

export function createDefaultInput(): PetSitterRatesInput {
  return { hoursSitting: '', daysOfCare: '1', petSittingCost: '' };
}

export function createEmptyInput(): PetSitterRatesInput {
  return { hoursSitting: '', daysOfCare: '', petSittingCost: '' };
}
