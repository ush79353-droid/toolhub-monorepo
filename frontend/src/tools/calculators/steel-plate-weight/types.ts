/** Steel plate weight (Omni Steel Plate Weight Calculator). */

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

export type PlateShape = 'rectangle' | 'square' | 'circular' | 'other';

export interface SteelPlateWeightInput {
  steelType: SteelTypeId;
  shape: PlateShape;
  lengthCm: string;
  widthCm: string;
  sideCm: string;
  diameterCm: string;
  areaCm2: string;
  thicknessCm: string;
  quantity: string;
}

export interface SteelPlateWeightResult {
  densityKgM3: number;
  areaCm2: number;
  volumeCm3: number;
  volumeM3: number;
  weightPerPieceKg: number;
  totalWeightKg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SteelPlateWeightFieldErrors = Partial<
  Record<keyof SteelPlateWeightInput | 'form', string>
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

export function createDefaultInput(): SteelPlateWeightInput {
  return {
    steelType: 'carbon',
    shape: 'rectangle',
    lengthCm: '200',
    widthCm: '100',
    sideCm: '',
    diameterCm: '',
    areaCm2: '',
    thicknessCm: '0.5',
    quantity: '1',
  };
}

export function createEmptyInput(): SteelPlateWeightInput {
  return {
    ...createDefaultInput(),
    lengthCm: '',
    widthCm: '',
    thicknessCm: '',
    quantity: '',
  };
}

export function inputsEqual(
  a: SteelPlateWeightInput,
  b: SteelPlateWeightInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
