export type PlateMaterialId =
  | 'silver'
  | 'steel'
  | 'aluminum'
  | 'copper'
  | 'lead'
  | 'custom';

export type PlateShapeId = 'rectangular' | 'circular';

/** Omni plate / metal chart densities kg/m³. Prompt default Silver 10,500. */
export const PLATE_DENSITY_KG_M3: Record<
  Exclude<PlateMaterialId, 'custom'>,
  number
> = {
  silver: 10500,
  steel: 7860,
  aluminum: 2700,
  copper: 8960,
  lead: 11340,
};

export const PLATE_MATERIAL_LABELS: Record<PlateMaterialId, string> = {
  silver: 'Silver',
  steel: 'Steel',
  aluminum: 'Aluminum',
  copper: 'Copper',
  lead: 'Lead',
  custom: 'Custom density',
};

export interface PlateWeightInput {
  material: PlateMaterialId;
  densityKgM3: string;
  shape: PlateShapeId;
  lengthCm: string;
  widthCm: string;
  diameterCm: string;
  thicknessCm: string;
  quantity: string;
}

export interface PlateWeightResult {
  densityKgM3: number;
  areaCm2: number;
  volumeCm3: number;
  weightPerPlateKg: number;
  quantity: number;
  totalWeightKg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PlateWeightFieldErrors = Partial<
  Record<keyof PlateWeightInput | 'form', string>
>;

export function createDefaultInput(): PlateWeightInput {
  return {
    material: 'silver',
    densityKgM3: '10500',
    shape: 'rectangular',
    lengthCm: '50',
    widthCm: '30',
    diameterCm: '40',
    thicknessCm: '0.5',
    quantity: '1',
  };
}

export function createEmptyInput(): PlateWeightInput {
  return {
    ...createDefaultInput(),
    lengthCm: '',
    widthCm: '',
    diameterCm: '',
    thicknessCm: '',
    quantity: '',
  };
}

export function inputsEqual(a: PlateWeightInput, b: PlateWeightInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
