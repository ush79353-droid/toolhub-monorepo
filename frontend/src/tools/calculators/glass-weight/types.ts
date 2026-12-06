export type GlassTypeId =
  | 'annealed'
  | 'tempered'
  | 'window'
  | 'laminated'
  | 'borosilicate'
  | 'custom';

export type GlassShape = 'rectangular' | 'circular';

export interface GlassWeightInput {
  glassType: GlassTypeId;
  densityGPerCm3: string;
  shape: GlassShape;
  heightCm: string;
  widthCm: string;
  diameterCm: string;
  thicknessMm: string;
  quantity: string;
}

export interface GlassWeightResult {
  densityGPerCm3: number;
  areaCm2: number;
  volumeCm3: number;
  weightPerPieceKg: number;
  totalWeightKg: number;
  quantity: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type GlassWeightFieldErrors = Partial<
  Record<keyof GlassWeightInput | 'form', string>
>;

/** Omni glass density table (g/cm³). */
export const GLASS_DENSITY: Record<Exclude<GlassTypeId, 'custom'>, number> = {
  annealed: 2.5,
  tempered: 2.52,
  window: 2.51,
  laminated: 2.48,
  borosilicate: 2.23,
};

export function densityForGlassType(type: GlassTypeId): string {
  if (type === 'custom') return '';
  return String(GLASS_DENSITY[type]);
}

export function createDefaultInput(): GlassWeightInput {
  return {
    glassType: 'annealed',
    densityGPerCm3: String(GLASS_DENSITY.annealed),
    shape: 'rectangular',
    heightCm: '40',
    widthCm: '40',
    diameterCm: '',
    thicknessMm: '12',
    quantity: '1',
  };
}

export function createEmptyInput(): GlassWeightInput {
  return {
    glassType: 'annealed',
    densityGPerCm3: String(GLASS_DENSITY.annealed),
    shape: 'rectangular',
    heightCm: '',
    widthCm: '',
    diameterCm: '',
    thicknessMm: '',
    quantity: '1',
  };
}

export function inputsEqual(a: GlassWeightInput, b: GlassWeightInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
