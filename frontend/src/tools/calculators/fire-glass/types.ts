export type FireGlassType = 'reflective' | 'recycled' | 'custom';
export type FirePitShape = 'rectangular' | 'square' | 'circular';

export interface FireGlassInput {
  glassType: FireGlassType;
  densityGPerCm3: string;
  shape: FirePitShape;
  lengthCm: string;
  widthCm: string;
  sideCm: string;
  diameterCm: string;
  depthCm: string;
}

export interface FireGlassResult {
  densityGPerCm3: number;
  areaCm2: number;
  volumeCm3: number;
  weightG: number;
  weightKg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FireGlassFieldErrors = Partial<
  Record<keyof FireGlassInput | 'form', string>
>;

/** Omni screenshot default for Reflective fire glass. */
export const REFLECTIVE_DENSITY = 1.4597;
/** Omni Construction sample recycled fire glass density. */
export const RECYCLED_DENSITY = 1.445;

export function densityForGlassType(type: FireGlassType): string {
  if (type === 'reflective') return String(REFLECTIVE_DENSITY);
  if (type === 'recycled') return String(RECYCLED_DENSITY);
  return '';
}

export function createDefaultInput(): FireGlassInput {
  return {
    glassType: 'reflective',
    densityGPerCm3: String(REFLECTIVE_DENSITY),
    shape: 'rectangular',
    lengthCm: '50',
    widthCm: '50',
    sideCm: '',
    diameterCm: '',
    depthCm: '5',
  };
}

export function createEmptyInput(): FireGlassInput {
  return {
    glassType: 'reflective',
    densityGPerCm3: String(REFLECTIVE_DENSITY),
    shape: 'rectangular',
    lengthCm: '',
    widthCm: '',
    sideCm: '',
    diameterCm: '',
    depthCm: '',
  };
}

export function inputsEqual(a: FireGlassInput, b: FireGlassInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
