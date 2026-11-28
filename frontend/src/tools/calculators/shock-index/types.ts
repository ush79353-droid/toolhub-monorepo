/** Shock Index / Modified SI / Age-adjusted SI. */

export interface ShockIndexInput {
  hrRaw: string;
  sbpRaw: string;
  showModified: boolean;
  dbpRaw: string;
  showAge: boolean;
  ageRaw: string;
}

export interface ShockIndexResult {
  si: number;
  map: number | null;
  msi: number | null;
  ageSi: number | null;
  formulaNote: string;
  disclaimer: string;
}

export type ShockIndexFieldErrors = {
  hrRaw?: string;
  sbpRaw?: string;
  dbpRaw?: string;
  ageRaw?: string;
};

export function createDefaultInput(): ShockIndexInput {
  return {
    hrRaw: '',
    sbpRaw: '',
    showModified: true,
    dbpRaw: '',
    showAge: false,
    ageRaw: '',
  };
}

export function createEmptyInput(): ShockIndexInput {
  return createDefaultInput();
}

export function inputsEqual(a: ShockIndexInput, b: ShockIndexInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
