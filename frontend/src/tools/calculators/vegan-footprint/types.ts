export interface VeganFootprintInput {
  daysVegan: string;
}

export interface VeganFootprintResult {
  animalLives: number;
  co2Kg: number;
  forestM2: number;
  grainKg: number;
  waterL: number;
  interpretation: string;
  disclaimer: string;
}

export type VeganFootprintFieldErrors = Partial<
  Record<keyof VeganFootprintInput | 'form', string>
>;

export function createDefaultInput(): VeganFootprintInput {
  return { daysVegan: '' };
}

export function createEmptyInput(): VeganFootprintInput {
  return createDefaultInput();
}
