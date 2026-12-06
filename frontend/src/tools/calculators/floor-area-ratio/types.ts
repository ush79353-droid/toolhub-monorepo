export interface FloorAreaRatioInput {
  carpetArea: string;
  builtUpArea: string;
  carpetToBuiltUpRatioPct: string;
  numberOfUnits: string;
  commonArea: string;
  openSpaceArea: string;
  totalLandArea: string;
  indoorArea: string;
  wallsArea: string;
}

export interface FloorAreaRatioResult {
  carpetArea: number;
  builtUpArea: number;
  carpetToBuiltUpRatioPct: number;
  numberOfUnits: number;
  superBuiltUpArea: number | null;
  totalBuiltUpArea: number;
  indoorArea: number;
  wallsArea: number;
  commonArea: number | null;
  openSpaceArea: number | null;
  totalLandArea: number | null;
  loadingFactor: number | null;
  openSpaceRatio: number | null;
  floorAreaRatio: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FloorAreaRatioFieldErrors = Partial<
  Record<keyof FloorAreaRatioInput | 'form', string>
>;

export function createDefaultInput(): FloorAreaRatioInput {
  return {
    carpetArea: '840',
    builtUpArea: '1400',
    carpetToBuiltUpRatioPct: '60',
    numberOfUnits: '100',
    commonArea: '',
    openSpaceArea: '',
    totalLandArea: '174240',
    indoorArea: '',
    wallsArea: '',
  };
}

export function createEmptyInput(): FloorAreaRatioInput {
  return {
    carpetArea: '',
    builtUpArea: '',
    carpetToBuiltUpRatioPct: '',
    numberOfUnits: '',
    commonArea: '',
    openSpaceArea: '',
    totalLandArea: '',
    indoorArea: '',
    wallsArea: '',
  };
}

export function inputsEqual(
  a: FloorAreaRatioInput,
  b: FloorAreaRatioInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
