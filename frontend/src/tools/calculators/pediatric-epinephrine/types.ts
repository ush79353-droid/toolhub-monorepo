/** Educational pediatric epinephrine volume worksheet (verified sources). */

export type WeightUnit = 'kg' | 'lb';

/**
 * Clinical contexts — not interchangeable.
 * - arrestIvIo: AHA PALS cardiac-arrest IV/IO
 * - arrestEt: historical ET alternative (IV/IO preferred)
 * - anaphylaxisIm: AAAAI 2023 anaphylaxis IM
 * - nebulizedCroup: common L-epinephrine nebulized teaching dose for croup
 */
export type EpiContext =
  | 'arrestIvIo'
  | 'arrestEt'
  | 'anaphylaxisIm'
  | 'nebulizedCroup';

export interface PediatricEpinephrineInput {
  weight: string;
  weightUnit: WeightUnit;
  context: EpiContext | '';
}

export interface PediatricEpinephrineResult {
  context: EpiContext;
  contextLabel: string;
  doseMgPerKg: number;
  uncappedDoseMg: number;
  doseMg: number;
  capped: boolean;
  maxDoseMg: number;
  concentrationMgPerMl: number;
  concentrationLabel: string;
  volumeMl: number;
  formattedVolumeMl: string;
  formattedDoseMg: string;
  sourceNote: string;
  disclaimer: string;
}

export type PediatricEpinephrineFieldErrors = {
  form?: string;
  weight?: string;
  context?: string;
};

export function createDefaultInput(): PediatricEpinephrineInput {
  return {
    weight: '',
    weightUnit: 'kg',
    context: '',
  };
}

export function createEmptyInput(): PediatricEpinephrineInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: PediatricEpinephrineInput,
  b: PediatricEpinephrineInput,
): boolean {
  return (
    a.weight === b.weight &&
    a.weightUnit === b.weightUnit &&
    a.context === b.context
  );
}
