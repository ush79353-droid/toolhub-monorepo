export interface AnimalMortalityRateInput {
  openingStock: string;
  newborns: string;
  animalsSold: string;
  closingStock: string;
  diseaseCases: string;
  diseaseDeaths: string;
}

export interface AnimalMortalityRateResult {
  availableStock: number;
  deaths: number;
  mortalityRatePercent: number;
  cumulativeMortality: number | null;
  caseMortalityPercent: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type AnimalMortalityRateFieldErrors = Partial<
  Record<keyof AnimalMortalityRateInput | 'form', string>
>;

export function createDefaultInput(): AnimalMortalityRateInput {
  return {
    openingStock: '',
    newborns: '',
    animalsSold: '',
    closingStock: '',
    diseaseCases: '',
    diseaseDeaths: '',
  };
}

export function createEmptyInput(): AnimalMortalityRateInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: AnimalMortalityRateInput,
  b: AnimalMortalityRateInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
