export type MetalId =
  | 'steel'
  | 'stainless'
  | 'aluminum'
  | 'brass'
  | 'copper'
  | 'iron'
  | 'titanium'
  | 'custom';

export type MetalShapeId =
  | 'rectangular'
  | 'circular'
  | 'hexagonal'
  | 'pipe'
  | 'sphere'
  | 'wire';

/** Omni metal weight chart (kg/m³). Steel default 7,860. */
export const METAL_DENSITY_KG_M3: Record<Exclude<MetalId, 'custom'>, number> =
  {
    steel: 7860,
    stainless: 7950,
    aluminum: 2700,
    brass: 8500,
    copper: 8960,
    iron: 7870,
    titanium: 4500,
  };

export const METAL_LABELS: Record<MetalId, string> = {
  steel: 'Steel',
  stainless: 'Steel (stainless)',
  aluminum: 'Aluminum (average)',
  brass: 'Brass',
  copper: 'Copper',
  iron: 'Iron',
  titanium: 'Titanium',
  custom: 'Custom density',
};

export const METAL_SHAPE_LABELS: Record<MetalShapeId, string> = {
  rectangular: 'Rectangular prism / sheet',
  circular: 'Circular prism',
  hexagonal: 'Hexagonal prism',
  pipe: 'Tube / pipe',
  sphere: 'Sphere',
  wire: 'Wire',
};

export interface MetalWeightInput {
  metal: MetalId;
  densityKgM3: string;
  showDensity: boolean;
  shape: MetalShapeId;
  lengthM: string;
  widthM: string;
  thicknessM: string;
  diameterM: string;
  outerDiameterM: string;
  wallThicknessM: string;
  quantity: string;
}

export interface MetalWeightResult {
  densityKgM3: number;
  volumePerPieceM3: number;
  quantity: number;
  totalWeightKg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type MetalWeightFieldErrors = Partial<
  Record<keyof MetalWeightInput | 'form', string>
>;

export function createDefaultInput(): MetalWeightInput {
  return {
    metal: 'steel',
    densityKgM3: String(METAL_DENSITY_KG_M3.steel),
    showDensity: false,
    shape: 'rectangular',
    lengthM: '1',
    widthM: '0.5',
    thicknessM: '0.01',
    diameterM: '0.05',
    outerDiameterM: '0.05',
    wallThicknessM: '0.005',
    quantity: '1',
  };
}

export function createEmptyInput(): MetalWeightInput {
  return {
    ...createDefaultInput(),
    lengthM: '',
    widthM: '',
    thicknessM: '',
    diameterM: '',
    outerDiameterM: '',
    wallThicknessM: '',
    quantity: '',
  };
}

export function inputsEqual(a: MetalWeightInput, b: MetalWeightInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
