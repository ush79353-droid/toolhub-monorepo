/** Stone weight (Omni Stone Weight Calculator). */

export type StoneShape = 'circular' | 'rectangular';

export type StoneMaterialId =
  | ''
  | 'granite'
  | 'limestone'
  | 'marble'
  | 'sandstone'
  | 'slate'
  | 'basalt'
  | 'quartzite'
  | 'custom';

export interface StoneWeightInput {
  shape: StoneShape;
  radiusCm: string;
  lengthCm: string;
  widthCm: string;
  thicknessCm: string;
  quantity: string;
  material: StoneMaterialId;
  densityKgM3: string;
  pricePerTonne: string;
}

export interface StoneWeightResult {
  areaM2: number;
  volumeM3: number;
  densityKgM3: number;
  weightKg: number;
  totalWeightKg: number;
  totalWeightT: number;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type StoneWeightFieldErrors = Partial<
  Record<keyof StoneWeightInput | 'form', string>
>;

export const STONE_MATERIALS: {
  id: Exclude<StoneMaterialId, '' | 'custom'>;
  label: string;
  densityKgM3: number;
}[] = [
  { id: 'granite', label: 'Granite', densityKgM3: 2650 },
  { id: 'limestone', label: 'Limestone', densityKgM3: 2500 },
  { id: 'marble', label: 'Marble', densityKgM3: 2550 },
  { id: 'sandstone', label: 'Sandstone', densityKgM3: 2500 },
  { id: 'slate', label: 'Slate', densityKgM3: 2750 },
  { id: 'basalt', label: 'Basalt', densityKgM3: 2900 },
  { id: 'quartzite', label: 'Quartzite', densityKgM3: 2700 },
];

export function createDefaultInput(): StoneWeightInput {
  return {
    shape: 'circular',
    radiusCm: '',
    lengthCm: '',
    widthCm: '',
    thicknessCm: '',
    quantity: '1',
    material: '',
    densityKgM3: '',
    pricePerTonne: '',
  };
}

export function createEmptyInput(): StoneWeightInput {
  return createDefaultInput();
}

export function inputsEqual(a: StoneWeightInput, b: StoneWeightInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
