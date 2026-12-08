export type WastewaterMode =
  | 'fm'
  | 'hrt'
  | 'mcrt'
  | 'sludge-age'
  | 'svi'
  | 'everything';

export type DemandMode = 'bod' | 'cod' | 'both';

export type YesNo = 'yes' | 'no';

export interface WastewaterInput {
  mode: WastewaterMode;
  demand: DemandMode;
  untreatedBodGL: string;
  treatedBodGL: string;
  untreatedCodGL: string;
  treatedCodGL: string;
  effluentFlowM3d: string;
  volumeKnown: YesNo;
  volumeM3: string;
  lengthM: string;
  widthM: string;
  sideWallDepthM: string;
  freeboardM: string;
  fmBod: string;
  fmCod: string;
  mlvssBodGL: string;
  mlvssCodGL: string;
  flowThroughM3d: string;
  clarifierVolumeKnown: YesNo;
  clarifierVolumeM3: string;
  clarifierLengthM: string;
  clarifierWidthM: string;
  clarifierSideWallDepthM: string;
  clarifierFreeboardM: string;
  mlssGL: string;
  effluentSsFlowM3d: string;
  effluentSsGL: string;
  wastedFlowM3d: string;
  wastedSsGL: string;
  primaryEffluentSsGL: string;
  settledSolidsMlL: string;
}

export interface WastewaterResult {
  primaryEffluentBodGL: number | null;
  primaryEffluentCodGL: number | null;
  bodLoadKgD: number | null;
  codLoadKgD: number | null;
  aerationVolumeM3: number | null;
  fmBod: number | null;
  fmCod: number | null;
  mlvssBodGL: number | null;
  mlvssBodKg: number | null;
  mlvssCodGL: number | null;
  mlvssCodKg: number | null;
  hrtDays: number | null;
  mcrtDays: number | null;
  sludgeAgeDays: number | null;
  svi: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type WastewaterFieldErrors = Partial<
  Record<keyof WastewaterInput | 'form', string>
>;

export function createDefaultInput(): WastewaterInput {
  return {
    mode: 'fm',
    demand: 'bod',
    untreatedBodGL: '',
    treatedBodGL: '',
    untreatedCodGL: '',
    treatedCodGL: '',
    effluentFlowM3d: '',
    volumeKnown: 'yes',
    volumeM3: '',
    lengthM: '',
    widthM: '',
    sideWallDepthM: '',
    freeboardM: '',
    fmBod: '',
    fmCod: '',
    mlvssBodGL: '',
    mlvssCodGL: '',
    flowThroughM3d: '',
    clarifierVolumeKnown: 'yes',
    clarifierVolumeM3: '',
    clarifierLengthM: '',
    clarifierWidthM: '',
    clarifierSideWallDepthM: '',
    clarifierFreeboardM: '',
    mlssGL: '',
    effluentSsFlowM3d: '',
    effluentSsGL: '',
    wastedFlowM3d: '',
    wastedSsGL: '',
    primaryEffluentSsGL: '',
    settledSolidsMlL: '',
  };
}

export function createEmptyInput(): WastewaterInput {
  return createDefaultInput();
}
