export type LipidUnit = 'mg/dL' | 'mmol/L';

export interface CholesterolRatioInput {
  totalCholesterol: string;
  hdl: string;
  ldl: string;
  triglycerides: string;
  /** Shared display/entry unit for all four analytes. */
  unit: LipidUnit;
  /**
   * When true, TG/HDL is computed after converting TG and HDL to mmol/L
   * (NCBI factors) and mmol/L interpretation bands apply.
   */
  showTgHdlInMmol: boolean;
}

export interface CholesterolRatioResult {
  tcHdl: number;
  tgHdl: number;
  ldlHdl: number;
  formattedTcHdl: string;
  formattedTgHdl: string;
  formattedLdlHdl: string;
  tcHdlBand: string;
  tgHdlBand: string;
  ldlHdlBand: string;
  tgHdlConvention: 'mg/dL' | 'mmol/L';
  disclaimer: string;
}

export type CholesterolRatioFieldErrors = {
  form?: string;
  totalCholesterol?: string;
  hdl?: string;
  ldl?: string;
  triglycerides?: string;
};

export function createDefaultInput(): CholesterolRatioInput {
  return {
    totalCholesterol: '',
    hdl: '',
    ldl: '',
    triglycerides: '',
    unit: 'mg/dL',
    showTgHdlInMmol: false,
  };
}

export function createEmptyInput(): CholesterolRatioInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: CholesterolRatioInput,
  b: CholesterolRatioInput,
): boolean {
  return (
    a.totalCholesterol === b.totalCholesterol &&
    a.hdl === b.hdl &&
    a.ldl === b.ldl &&
    a.triglycerides === b.triglycerides &&
    a.unit === b.unit &&
    a.showTgHdlInMmol === b.showTgHdlInMmol
  );
}
