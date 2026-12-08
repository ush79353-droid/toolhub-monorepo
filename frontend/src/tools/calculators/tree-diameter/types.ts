export interface TreeDiameterInput {
  circumferenceCm: string;
  barkThicknessCm: string;
  showBarkSingle: boolean;
  stem1: string;
  stem2: string;
  stem3: string;
  stem4: string;
  stem5: string;
  stem6: string;
  barkThicknessMultiCm: string;
  showBarkMulti: boolean;
}

export interface TreeDiameterResult {
  diameterCm: number;
  diameterUnderBarkCm: number | null;
  multiDiameterCm: number;
  multiDiameterUnderBarkCm: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type TreeDiameterFieldErrors = Partial<
  Record<keyof TreeDiameterInput | 'form', string>
>;

export function createDefaultInput(): TreeDiameterInput {
  return {
    circumferenceCm: '3',
    barkThicknessCm: '',
    showBarkSingle: false,
    stem1: '0',
    stem2: '0',
    stem3: '0',
    stem4: '0',
    stem5: '0',
    stem6: '0',
    barkThicknessMultiCm: '',
    showBarkMulti: false,
  };
}

export function createEmptyInput(): TreeDiameterInput {
  return {
    circumferenceCm: '',
    barkThicknessCm: '',
    showBarkSingle: false,
    stem1: '0',
    stem2: '0',
    stem3: '0',
    stem4: '0',
    stem5: '0',
    stem6: '0',
    barkThicknessMultiCm: '',
    showBarkMulti: false,
  };
}
