/** Pack-years smoking exposure. */

export interface PackYearInput {
  cigarettesPerDayRaw: string;
  yearsRaw: string;
  cigarettesPerPackRaw: string;
  showPackDetails: boolean;
}

export interface PackYearResult {
  packYears: number;
  cigarettesPerPack: number;
  disclaimer: string;
  formulaNote: string;
}

export type PackYearFieldErrors = {
  cigarettesPerDayRaw?: string;
  yearsRaw?: string;
  cigarettesPerPackRaw?: string;
};

export function createDefaultInput(): PackYearInput {
  return {
    cigarettesPerDayRaw: '',
    yearsRaw: '',
    cigarettesPerPackRaw: '20',
    showPackDetails: false,
  };
}

export function createEmptyInput(): PackYearInput {
  return createDefaultInput();
}

export function inputsEqual(a: PackYearInput, b: PackYearInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
