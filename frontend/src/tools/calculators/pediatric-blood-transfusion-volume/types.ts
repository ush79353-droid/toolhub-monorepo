/** Davies pediatric RBC transfusion volume estimate. */

export type WeightUnit = 'kg' | 'lb';

export interface PediatricBloodTransfusionVolumeInput {
  weightRaw: string;
  weightUnit: WeightUnit;
  hbIncrementRaw: string;
  hematocritPctRaw: string;
}

export interface PediatricBloodTransfusionVolumeResult {
  volumeMl: number;
  weightKg: number;
  hbIncrement: number;
  hematocritFraction: number;
  formulaNote: string;
  disclaimer: string;
}

export type PediatricBloodTransfusionVolumeFieldErrors = {
  weightRaw?: string;
  hbIncrementRaw?: string;
  hematocritPctRaw?: string;
};

export function createDefaultInput(): PediatricBloodTransfusionVolumeInput {
  return {
    weightRaw: '',
    weightUnit: 'kg',
    hbIncrementRaw: '',
    hematocritPctRaw: '',
  };
}

export function createEmptyInput(): PediatricBloodTransfusionVolumeInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: PediatricBloodTransfusionVolumeInput,
  b: PediatricBloodTransfusionVolumeInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
