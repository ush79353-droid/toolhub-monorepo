/**
 * Roll Length Calculator — wound material on a cylindrical core.
 * Dimensions normalized to meters internally.
 */

export type DiameterUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type ThicknessUnit = 'um' | 'mm' | 'cm' | 'in' | 'mil';
export type LengthUnit = 'mm' | 'cm' | 'm' | 'km' | 'in' | 'ft' | 'yd';
export type WidthUnit = DiameterUnit;
export type DensityUnit = 'kg_m3' | 'g_cm3';

export type SolveTarget = 'length' | 'outer' | 'inner' | 'thickness';

export type MaterialPreset =
  | 'custom'
  | 'paper'
  | 'plastic'
  | 'fabric'
  | 'foil'
  | 'vinyl'
  | 'packaging'
  | 'wallpaper'
  | 'carpet'
  | 'tape';

export const DIAMETER_UNIT_LABELS: Record<DiameterUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'in',
  ft: 'ft',
};

export const THICKNESS_UNIT_LABELS: Record<ThicknessUnit, string> = {
  um: 'µm',
  mm: 'mm',
  cm: 'cm',
  in: 'in',
  mil: 'mil',
};

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  km: 'km',
  in: 'in',
  ft: 'ft',
  yd: 'yd',
};

export const SOLVE_TARGET_LABELS: Record<SolveTarget, string> = {
  length: 'Material length (L)',
  outer: 'Outer diameter (D)',
  inner: 'Inner diameter (d)',
  thickness: 'Material thickness (T)',
};

export const MATERIAL_PRESET_LABELS: Record<MaterialPreset, string> = {
  custom: 'Custom material',
  paper: 'Paper',
  plastic: 'Plastic film',
  fabric: 'Fabric',
  foil: 'Aluminum foil',
  vinyl: 'Vinyl',
  packaging: 'Packaging film',
  wallpaper: 'Wallpaper',
  carpet: 'Carpet',
  tape: 'Adhesive tape',
};

export interface RollLengthInput {
  solveTarget: SolveTarget;
  outerDiameter: string;
  outerUnit: DiameterUnit;
  innerDiameter: string;
  innerUnit: DiameterUnit;
  thickness: string;
  thicknessUnit: ThicknessUnit;
  length: string;
  lengthUnit: LengthUnit;
  material: MaterialPreset;
  showDetails: boolean;
  showOptional: boolean;
  width: string;
  widthUnit: WidthUnit;
  density: string;
  densityUnit: DensityUnit;
}

export interface RollLengthBreakdown {
  outerM: number;
  innerM: number;
  thicknessM: number;
  lengthM: number;
  outerDisplay: number;
  innerDisplay: number;
  thicknessDisplay: number;
  lengthDisplay: number;
  outerRadiusM: number;
  innerRadiusM: number;
  radialDepthM: number;
  approxTurns: number;
  crossSectionAreaM2: number;
  volumeM3: number | null;
  massKg: number | null;
  formulaUsed: string;
}

export interface RollLengthResult {
  solveTarget: SolveTarget;
  breakdown: RollLengthBreakdown;
  explanation: string;
  formulaSteps: string[];
  warnings: string[];
}

export type RollLengthFieldErrors = {
  form?: string;
  outerDiameter?: string;
  innerDiameter?: string;
  thickness?: string;
  length?: string;
  width?: string;
  density?: string;
};

export function createEmptyInput(): RollLengthInput {
  return {
    solveTarget: 'length',
    outerDiameter: '20',
    outerUnit: 'cm',
    innerDiameter: '5',
    innerUnit: 'cm',
    thickness: '0.2',
    thicknessUnit: 'mm',
    length: '',
    lengthUnit: 'm',
    material: 'custom',
    showDetails: true,
    showOptional: false,
    width: '',
    widthUnit: 'cm',
    density: '',
    densityUnit: 'kg_m3',
  };
}

export function createBlankInput(): RollLengthInput {
  return {
    ...createEmptyInput(),
    outerDiameter: '',
    innerDiameter: '',
    thickness: '',
    length: '',
    width: '',
    density: '',
  };
}
