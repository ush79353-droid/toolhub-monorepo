/**
 * Snowman Calculator — sphere geometry + snow volume/mass planning estimates.
 */

export const MODEL_NOTE =
  'Snowballs are modeled as non-overlapping spheres (V=πD³/6). Mass = density×volume. Available snow ≈ area×depth. Density presets are illustrative. Survival guidance is qualitative—not a melting forecast.';

export const DISCLAIMER =
  'Planning estimates only. Rolling/lifting snowballs can be unsafe—use help and never lift beyond your capacity. Not a weather or medical forecast.';

export const GUIDANCE_NOTE =
  'Pick a mode, set snow density/depth/area, choose 2–3 balls and a diameter ratio, then review volume, mass, and snow sufficiency.';

export type CalcMode = 'build' | 'estimate';
export type BallCount = 2 | 3;
export type RatioPreset = '1-2-3' | '3-5-8' | 'custom';
export type DriveDim = 'small' | 'medium' | 'large' | 'height';
export type LengthUnit = 'cm' | 'm' | 'in' | 'ft';
export type DepthUnit = 'mm' | 'cm' | 'm' | 'in';
export type AreaUnit = 'm2' | 'ft2';
export type AreaMode = 'known' | 'help';
export type AreaShape = 'rect' | 'circle';
export type DensityPreset = 'fresh' | 'damp' | 'settled' | 'custom';
export type SunExposure = 'low' | 'moderate' | 'high';
export type WindLevel = 'calm' | 'breezy' | 'windy';
export type SurvivalBand = 'longer' | 'moderate' | 'short';

export const LENGTH_UNITS: readonly {
  value: LengthUnit;
  label: string;
  toM: number;
}[] = [
  { value: 'cm', label: 'cm', toM: 0.01 },
  { value: 'm', label: 'm', toM: 1 },
  { value: 'in', label: 'in', toM: 0.0254 },
  { value: 'ft', label: 'ft', toM: 0.3048 },
];

export const DEPTH_UNITS: readonly {
  value: DepthUnit;
  label: string;
  toM: number;
}[] = [
  { value: 'mm', label: 'mm', toM: 0.001 },
  { value: 'cm', label: 'cm', toM: 0.01 },
  { value: 'm', label: 'm', toM: 1 },
  { value: 'in', label: 'in', toM: 0.0254 },
];

export const AREA_UNITS: readonly {
  value: AreaUnit;
  label: string;
  toM2: number;
}[] = [
  { value: 'm2', label: 'm²', toM2: 1 },
  { value: 'ft2', label: 'ft²', toM2: 0.09290304 },
];

/** Illustrative density presets (kg/m³)—not universal constants. */
export const DENSITY_PRESETS: readonly {
  id: DensityPreset;
  label: string;
  kgPerM3: number | null;
}[] = [
  { id: 'fresh', label: 'Fresh snow (~10 kg/m³)', kgPerM3: 10 },
  { id: 'damp', label: 'Damp fresh snow (~110 kg/m³)', kgPerM3: 110 },
  { id: 'settled', label: 'Settled snow (~260 kg/m³)', kgPerM3: 260 },
  { id: 'custom', label: 'Custom density', kgPerM3: null },
];

export interface SnowmanInput {
  mode: CalcMode;
  densityPreset: DensityPreset;
  customDensity: string;
  depth: string;
  depthUnit: DepthUnit;
  areaMode: AreaMode;
  areaKnown: string;
  areaUnit: AreaUnit;
  areaShape: AreaShape;
  length: string;
  width: string;
  radius: string;
  lengthUnit: LengthUnit;
  ballCount: BallCount;
  ratioPreset: RatioPreset;
  customRatioA: string;
  customRatioB: string;
  customRatioC: string;
  driveDim: DriveDim;
  driveValue: string;
  dimUnit: LengthUnit;
  liftThresholdKg: string;
  ambientC: string;
  sun: SunExposure;
  wind: WindLevel;
}

export interface BallResult {
  label: string;
  diameterM: number;
  volumeM3: number;
  massKg: number;
}

export interface SnowmanResult {
  mode: CalcMode;
  ballCount: BallCount;
  ratioLabel: string;
  ratioParts: number[];
  diametersM: number[];
  heightM: number;
  balls: BallResult[];
  totalVolumeM3: number;
  totalMassKg: number;
  densityKgM3: number;
  areaM2: number;
  depthM: number;
  availableVolumeM3: number;
  requiredVolumeM3: number;
  sufficiency: number;
  snowEnough: boolean;
  leftoverVolumeM3: number;
  shortfallVolumeM3: number;
  largestMassKg: number;
  liftThresholdKg: number;
  liftNote: string;
  ambientC: number | null;
  sun: SunExposure;
  wind: WindLevel;
  survivalBand: SurvivalBand;
  survivalText: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type SnowmanFieldErrors = {
  form?: string;
  customDensity?: string;
  depth?: string;
  areaKnown?: string;
  length?: string;
  width?: string;
  radius?: string;
  customRatioA?: string;
  customRatioB?: string;
  customRatioC?: string;
  driveValue?: string;
  liftThresholdKg?: string;
  ambientC?: string;
};

export function createEmptyInput(): SnowmanInput {
  return {
    mode: 'build',
    densityPreset: 'damp',
    customDensity: '110',
    depth: '20',
    depthUnit: 'cm',
    areaMode: 'known',
    areaKnown: '25',
    areaUnit: 'm2',
    areaShape: 'rect',
    length: '5',
    width: '5',
    radius: '2.5',
    lengthUnit: 'm',
    ballCount: 3,
    ratioPreset: '3-5-8',
    customRatioA: '3',
    customRatioB: '5',
    customRatioC: '8',
    driveDim: 'height',
    driveValue: '150',
    dimUnit: 'cm',
    liftThresholdKg: '25',
    ambientC: '0',
    sun: 'moderate',
    wind: 'calm',
  };
}

export function createBlankInput(): SnowmanInput {
  return {
    mode: 'build',
    densityPreset: 'damp',
    customDensity: '',
    depth: '',
    depthUnit: 'cm',
    areaMode: 'known',
    areaKnown: '',
    areaUnit: 'm2',
    areaShape: 'rect',
    length: '',
    width: '',
    radius: '',
    lengthUnit: 'm',
    ballCount: 3,
    ratioPreset: '3-5-8',
    customRatioA: '',
    customRatioB: '',
    customRatioC: '',
    driveDim: 'height',
    driveValue: '',
    dimUnit: 'cm',
    liftThresholdKg: '',
    ambientC: '',
    sun: 'moderate',
    wind: 'calm',
  };
}
