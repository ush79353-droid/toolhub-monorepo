export type MlvssMethod = 'laboratory' | 'industrial';

export interface MlvssInput {
  method: MlvssMethod;
  // Laboratory
  mlssSampleDm3: string;
  mlssFilterG: string;
  mlssFilterResidueG: string;
  fsSampleDm3: string;
  fsCrucibleG: string;
  fsCrucibleAshG: string;
  // Industrial
  untreatedCodMgL: string;
  primaryTreatedCodMgL: string;
  flowMgd: string;
  fMRatio: string;
  lengthFt: string;
  widthFt: string;
  sideWallDepthFt: string;
  freeBoardFt: string;
}

export interface MlvssResult {
  method: MlvssMethod;
  mlssGL: number | null;
  fixedSolidsGL: number | null;
  mlvssMgL: number;
  primaryEffluentCod: number | null;
  codLbDay: number | null;
  aerationVolMg: number | null;
  hrtHours: number | null;
  mlvssLbs: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type MlvssFieldErrors = Partial<
  Record<keyof MlvssInput | 'form', string>
>;

export function createDefaultInput(): MlvssInput {
  return {
    method: 'laboratory',
    mlssSampleDm3: '',
    mlssFilterG: '',
    mlssFilterResidueG: '',
    fsSampleDm3: '',
    fsCrucibleG: '',
    fsCrucibleAshG: '',
    untreatedCodMgL: '',
    primaryTreatedCodMgL: '',
    flowMgd: '',
    fMRatio: '',
    lengthFt: '',
    widthFt: '',
    sideWallDepthFt: '',
    freeBoardFt: '',
  };
}

export function createEmptyInput(): MlvssInput {
  return createDefaultInput();
}
