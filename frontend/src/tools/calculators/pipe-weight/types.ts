export type PipeMaterialId =
  | 'mild-steel'
  | 'plain-steel'
  | 'stainless'
  | 'aluminum'
  | 'copper'
  | 'pvc'
  | 'custom';

/** Densities g/cm³ from Omni pipe-weight table; mild steel prompt default 7.88. */
export const PIPE_MATERIAL_DENSITY_G_CM3: Record<
  Exclude<PipeMaterialId, 'custom'>,
  number
> = {
  'mild-steel': 7.88,
  'plain-steel': 7.85,
  stainless: 8.03,
  aluminum: 2.7,
  copper: 8.96,
  pvc: 1.45,
};

export const PIPE_MATERIAL_LABELS: Record<PipeMaterialId, string> = {
  'mild-steel': 'Mild steel',
  'plain-steel': 'Plain steel (avg)',
  stainless: 'Stainless steel',
  aluminum: 'Aluminum',
  copper: 'Copper',
  pvc: 'PVC',
  custom: 'Custom density',
};

export interface PipeWeightInput {
  material: PipeMaterialId;
  densityGCm3: string;
  outerDiameterCm: string;
  innerDiameterCm: string;
  wallThicknessCm: string;
  lengthM: string;
  showMultiple: boolean;
  quantity: string;
}

export interface PipeWeightResult {
  densityGCm3: number;
  outerDiameterCm: number;
  innerDiameterCm: number;
  wallThicknessCm: number;
  volumeCm3: number;
  volumeM3: number;
  linearDensityKgM: number;
  weightPerPipeKg: number;
  quantity: number;
  totalWeightKg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PipeWeightFieldErrors = Partial<
  Record<keyof PipeWeightInput | 'form', string>
>;

export function createDefaultInput(): PipeWeightInput {
  return {
    material: 'mild-steel',
    densityGCm3: '7.88',
    outerDiameterCm: '10',
    innerDiameterCm: '',
    wallThicknessCm: '1',
    lengthM: '10',
    showMultiple: false,
    quantity: '1',
  };
}

export function createEmptyInput(): PipeWeightInput {
  return {
    ...createDefaultInput(),
    outerDiameterCm: '',
    innerDiameterCm: '',
    wallThicknessCm: '',
    lengthM: '',
    quantity: '',
  };
}

export function inputsEqual(a: PipeWeightInput, b: PipeWeightInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
