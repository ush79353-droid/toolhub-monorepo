export type JoistMode = 'cost' | 'span';

export type NominalJoist =
  | '2x4'
  | '2x6'
  | '2x8'
  | '2x10'
  | '2x12'
  | 'custom';

export type DeflectionLimit = 240 | 360 | 480 | 600 | 720;

export type WoodSpeciesId =
  | 'douglas-fir-larch'
  | 'hem-fir'
  | 'southern-pine'
  | 'spruce-pine-fir'
  | 'custom';

export type LumberGrade =
  | 'select'
  | 'no1'
  | 'no2'
  | 'no3'
  | 'stud'
  | 'construction'
  | 'standard'
  | 'utility';

export interface FloorJoistInput {
  mode: JoistMode;
  lengthM: string;
  widthM: string;
  nominal: NominalJoist;
  thicknessCm: string;
  heightCm: string;
  spacingCm: string;
  priceFloor: string;
  priceEnd: string;
  wastePct: string;
  species: WoodSpeciesId;
  grade: LumberGrade;
  customEPsi: string;
  deflection: DeflectionLimit;
  loadPsf: string;
}

export interface FloorJoistCostResult {
  kind: 'cost';
  joistLengthM: number;
  joistQty: number;
  endJoistLengthM: number;
  endJoistQty: number;
  purchaseJoists: number;
  purchaseEnds: number;
  totalCost: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export interface FloorJoistSpanResult {
  kind: 'span';
  maxSpanM: number;
  maxSpanFt: number;
  ePsi: number;
  iCm4: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FloorJoistResult = FloorJoistCostResult | FloorJoistSpanResult;

export type FloorJoistFieldErrors = Partial<
  Record<keyof FloorJoistInput | 'form', string>
>;

export function createDefaultInput(): FloorJoistInput {
  return {
    mode: 'cost',
    lengthM: '',
    widthM: '',
    nominal: '2x4',
    thicknessCm: '3.81',
    heightCm: '8.89',
    spacingCm: '30',
    priceFloor: '',
    priceEnd: '',
    wastePct: '5',
    species: 'douglas-fir-larch',
    grade: 'no2',
    customEPsi: '',
    deflection: 240,
    loadPsf: '40',
  };
}

export function createEmptyInput(): FloorJoistInput {
  return {
    ...createDefaultInput(),
    thicknessCm: '',
    heightCm: '',
    spacingCm: '',
    wastePct: '',
    loadPsf: '',
  };
}

export function inputsEqual(a: FloorJoistInput, b: FloorJoistInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
