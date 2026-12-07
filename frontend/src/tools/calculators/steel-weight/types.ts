/** Steel weight by shape (Omni Steel Weight Calculator). */

export type SteelTypeId =
  | 'tool'
  | 'wrought'
  | 'carbonTool'
  | 'coldDrawn'
  | 'carbon'
  | 'c1020'
  | 'pureIron'
  | 'mild'
  | 'stainless';

export type SteelShape =
  | 'roundBar'
  | 'squareBar'
  | 'rectangularBar'
  | 'hexBar'
  | 'circularTube'
  | 'plate';

export interface SteelWeightInput {
  steelType: SteelTypeId;
  shape: SteelShape;
  diameterMm: string;
  sideMm: string;
  widthMm: string;
  heightMm: string;
  wallMm: string;
  lengthMm: string;
  thicknessMm: string;
  quantity: string;
}

export interface SteelWeightResult {
  densityKgM3: number;
  areaMm2: number;
  volumeMm3: number;
  weightPerPieceKg: number;
  totalWeightKg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SteelWeightFieldErrors = Partial<
  Record<keyof SteelWeightInput | 'form', string>
>;

export const STEEL_TYPES: {
  id: SteelTypeId;
  label: string;
  densityKgM3: number;
}[] = [
  { id: 'tool', label: 'Tool steel', densityKgM3: 7715 },
  { id: 'wrought', label: 'Wrought iron', densityKgM3: 7750 },
  { id: 'carbonTool', label: 'Carbon tool steel', densityKgM3: 7820 },
  { id: 'coldDrawn', label: 'Cold-drawn steel', densityKgM3: 7830 },
  { id: 'carbon', label: 'Carbon steel', densityKgM3: 7840 },
  { id: 'c1020', label: 'C1020 HR steel', densityKgM3: 7850 },
  { id: 'pureIron', label: 'Pure iron', densityKgM3: 7860 },
  { id: 'mild', label: 'Mild steel', densityKgM3: 7870 },
  { id: 'stainless', label: 'Stainless steel', densityKgM3: 8030 },
];

export const SHAPE_OPTIONS: { value: SteelShape; label: string }[] = [
  { value: 'roundBar', label: 'Round bar' },
  { value: 'squareBar', label: 'Square bar' },
  { value: 'rectangularBar', label: 'Rectangular bar' },
  { value: 'hexBar', label: 'Hexagonal bar' },
  { value: 'circularTube', label: 'Circular tube' },
  { value: 'plate', label: 'Plate / sheet' },
];

export function createDefaultInput(): SteelWeightInput {
  return {
    steelType: 'carbon',
    shape: 'roundBar',
    diameterMm: '12',
    sideMm: '',
    widthMm: '',
    heightMm: '',
    wallMm: '',
    lengthMm: '1000',
    thicknessMm: '',
    quantity: '1',
  };
}

export function createEmptyInput(): SteelWeightInput {
  return {
    ...createDefaultInput(),
    diameterMm: '',
    lengthMm: '',
    quantity: '',
  };
}

export function inputsEqual(a: SteelWeightInput, b: SteelWeightInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
