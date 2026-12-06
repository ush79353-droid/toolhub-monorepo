export type LipidUnit = 'mg/dL' | 'mmol/L';

export type LdlEstimateMethod = 'friedewald' | 'martin-hopkins';

export interface LdlInput {
  totalCholesterol: string;
  hdl: string;
  triglycerides: string;
  /** Shared lab unit for TC, HDL, TG, and LDL display. */
  unit: LipidUnit;
}

export interface LdlResult {
  ldlMgDl: number;
  formattedLdl: string;
  unit: LipidUnit;
  method: LdlEstimateMethod;
  methodLabel: string;
  formulaCitation: string;
  /** Patient-specific TG:VLDL-C ratio when Martin-Hopkins is used. */
  novelFactor: number | null;
  warnings: readonly string[];
  teachingNote: string | null;
  disclaimer: string;
}

export type LdlFieldErrors = {
  form?: string;
  totalCholesterol?: string;
  hdl?: string;
  triglycerides?: string;
};

export function createDefaultInput(): LdlInput {
  return {
    totalCholesterol: '',
    hdl: '',
    triglycerides: '',
    unit: 'mg/dL',
  };
}

export function createEmptyInput(): LdlInput {
  return createDefaultInput();
}

export function inputsEqual(a: LdlInput, b: LdlInput): boolean {
  return (
    a.totalCholesterol === b.totalCholesterol &&
    a.hdl === b.hdl &&
    a.triglycerides === b.triglycerides &&
    a.unit === b.unit
  );
}