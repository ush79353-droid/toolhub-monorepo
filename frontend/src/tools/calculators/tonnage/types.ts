/** Aggregate tonnage (Omni Tonnage Calculator). */

export type TonnageMaterialId =
  | 'aggregateBase'
  | 'gravel'
  | 'sand'
  | 'crushedStone'
  | 'custom';

export interface TonnageInput {
  material: TonnageMaterialId;
  densityKgM3: string;
  lengthM: string;
  widthM: string;
  areaM2: string;
  useArea: boolean;
  depthCm: string;
  wastePct: string;
  pricePerTonne: string;
}

export interface TonnageResult {
  areaM2: number;
  volumeM3: number;
  densityKgM3: number;
  massKg: number;
  tonnageT: number;
  tonnageWithWasteT: number;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type TonnageFieldErrors = Partial<
  Record<keyof TonnageInput | 'form', string>
>;

export const TONNAGE_MATERIALS: {
  id: Exclude<TonnageMaterialId, 'custom'>;
  label: string;
  densityKgM3: number;
}[] = [
  { id: 'aggregateBase', label: 'Aggregate base course', densityKgM3: 2242.6 },
  { id: 'gravel', label: 'Gravel', densityKgM3: 1682 },
  { id: 'sand', label: 'Sand', densityKgM3: 1602 },
  { id: 'crushedStone', label: 'Crushed stone', densityKgM3: 1602 },
];

export function createDefaultInput(): TonnageInput {
  return {
    material: 'aggregateBase',
    densityKgM3: '2242.6',
    lengthM: '',
    widthM: '',
    areaM2: '',
    useArea: false,
    depthCm: '',
    wastePct: '0',
    pricePerTonne: '',
  };
}

export function createEmptyInput(): TonnageInput {
  return {
    ...createDefaultInput(),
    densityKgM3: '',
    wastePct: '',
  };
}

export function inputsEqual(a: TonnageInput, b: TonnageInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
