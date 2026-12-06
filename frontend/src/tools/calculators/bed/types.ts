export type IrradiationDuration = 'short' | 'long';

export type DoseUnit = 'Gy' | 'cGy';

export interface BedInput {
  duration: IrradiationDuration;
  alphaBeta: string;
  dosePerFraction: string;
  dosePerFractionUnit: DoseUnit;
  totalDose: string;
  totalDoseUnit: DoseUnit;
  /** Dose-rate / repair factor g (0 < g ≤ 1). Only used when duration is long. */
  doseRateFactor: string;
  resultUnit: DoseUnit;
}

export interface BedResult {
  bedGy: number;
  eqd2Gy: number;
  formattedBed: string;
  formattedEqd2: string;
  bedDisplay: number;
  eqd2Display: number;
  formulaNote: string;
  disclaimer: string;
}

export type BedFieldErrors = {
  form?: string;
  alphaBeta?: string;
  dosePerFraction?: string;
  totalDose?: string;
  doseRateFactor?: string;
};

export function createDefaultInput(): BedInput {
  return {
    duration: 'short',
    alphaBeta: '10',
    dosePerFraction: '',
    dosePerFractionUnit: 'Gy',
    totalDose: '',
    totalDoseUnit: 'Gy',
    doseRateFactor: '',
    resultUnit: 'Gy',
  };
}

export function createEmptyInput(): BedInput {
  return {
    duration: 'short',
    alphaBeta: '',
    dosePerFraction: '',
    dosePerFractionUnit: 'Gy',
    totalDose: '',
    totalDoseUnit: 'Gy',
    doseRateFactor: '',
    resultUnit: 'Gy',
  };
}

export function inputsEqual(a: BedInput, b: BedInput): boolean {
  return (
    a.duration === b.duration &&
    a.alphaBeta === b.alphaBeta &&
    a.dosePerFraction === b.dosePerFraction &&
    a.dosePerFractionUnit === b.dosePerFractionUnit &&
    a.totalDose === b.totalDose &&
    a.totalDoseUnit === b.totalDoseUnit &&
    a.doseRateFactor === b.doseRateFactor &&
    a.resultUnit === b.resultUnit
  );
}
