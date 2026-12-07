export type DnaSampleType = 'ssdna' | 'dsdna' | 'rna' | 'custom';

/** Omni CF (µg/mL per A260 unit at 1 cm). */
export const CONVERSION_FACTORS: Record<
  Exclude<DnaSampleType, 'custom'>,
  number
> = {
  ssdna: 33,
  dsdna: 50,
  rna: 40,
};

export interface DnaConcentrationInput {
  sampleType: DnaSampleType;
  conversionFactor: string;
  absorbance: string;
  pathlengthCm: string;
  dilutionFactor: string;
}

export interface DnaConcentrationResult {
  concentrationUgPerMl: number;
  conversionFactor: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DnaConcentrationFieldErrors = Partial<
  Record<keyof DnaConcentrationInput | 'form', string>
>;

export function createDefaultInput(): DnaConcentrationInput {
  return {
    sampleType: 'ssdna',
    conversionFactor: '33',
    absorbance: '',
    pathlengthCm: '1',
    dilutionFactor: '1',
  };
}

export function createEmptyInput(): DnaConcentrationInput {
  return createDefaultInput();
}
