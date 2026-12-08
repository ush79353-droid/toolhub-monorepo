import type { LengthUnit } from './units';
import { TYPICAL_CONCRETE_DENSITY_KG_M3 } from './units';

export type ModuleId = 'slab' | 'cylinder' | 'tube' | 'curb' | 'stairs';

export interface VolumeExtras {
  /** Optional concrete density kg/m³ — empty skips weight. */
  densityKgM3: string;
  /** Optional bag yield in m³ — empty skips bag estimate. */
  bagYieldM3: string;
}

export interface SlabInput extends VolumeExtras {
  length: string;
  lengthUnit: LengthUnit;
  width: string;
  widthUnit: LengthUnit;
  height: string;
  heightUnit: LengthUnit;
  quantity: string;
}

export interface CylinderInput extends VolumeExtras {
  diameter: string;
  diameterUnit: LengthUnit;
  height: string;
  heightUnit: LengthUnit;
  quantity: string;
}

export interface TubeInput extends VolumeExtras {
  outerDiameter: string;
  outerUnit: LengthUnit;
  innerDiameter: string;
  innerUnit: LengthUnit;
  height: string;
  heightUnit: LengthUnit;
  quantity: string;
}

export interface CurbInput extends VolumeExtras {
  curbDepth: string;
  curbDepthUnit: LengthUnit;
  gutterWidth: string;
  gutterWidthUnit: LengthUnit;
  curbHeight: string;
  curbHeightUnit: LengthUnit;
  flagThickness: string;
  flagThicknessUnit: LengthUnit;
  length: string;
  lengthUnit: LengthUnit;
  quantity: string;
}

export interface StairsInput extends VolumeExtras {
  run: string;
  runUnit: LengthUnit;
  rise: string;
  riseUnit: LengthUnit;
  width: string;
  widthUnit: LengthUnit;
  platformDepth: string;
  platformDepthUnit: LengthUnit;
  risers: string;
}

export interface ConcreteVolumeResult {
  moduleId: ModuleId;
  moduleLabel: string;
  volumeOneM3: number;
  quantity: number;
  volumeM3: number;
  volumeFt3: number;
  volumeYd3: number;
  volumeL: number;
  formula: string;
  details: string[];
  crossSectionM2: number | null;
  weightKg: number | null;
  densityKgM3: number | null;
  densityNote: string | null;
  bags: number | null;
  bagYieldM3: number | null;
  primaryLabel: string;
  primaryValue: string;
  summaryText: string;
}

export type FieldErrors = Record<string, string | undefined> & { form?: string };

export const MODEL_NOTE =
  'Volumes are geometric takeoffs in m³ after converting all lengths to meters. Optional weight uses your entered density; optional bags use ceil(volume ÷ bag yield m³).';

export const DISCLAIMER =
  'Educational concrete volume estimate—not a structural design or delivery ticket. Order slightly more than calculated to avoid short pours.';

export const GUIDANCE_NOTE =
  'The Concrete Calculator estimates the volume and weight of concrete necessary to cover a given area. Purchasing slightly more concrete than the estimated result can reduce the probability of having insufficient concrete.';

export const CURB_FORMULA_NOTE =
  'Curb & gutter: non-overlapping L-section A = (curbDepth × curbHeight) + (gutterWidth × flagThickness); V = A × length × qty. Flag under the curb stem is not double-counted.';

export const STAIRS_FORMULA_NOTE =
  'Stairs (Calculator.net stepped body): V_steps = width × run × rise × N(N+1)/2; total height = rise × N; V_platform = width × platformDepth × totalHeight (platformDepth = supporting slab/base thickness). V = V_steps + V_platform.';

function extras(): VolumeExtras {
  return { densityKgM3: '', bagYieldM3: '' };
}

export function createDefaultSlab(): SlabInput {
  return {
    length: '5',
    lengthUnit: 'm',
    width: '2.5',
    widthUnit: 'm',
    height: '5',
    heightUnit: 'cm',
    quantity: '1',
    ...extras(),
  };
}

export function createDefaultCylinder(): CylinderInput {
  return {
    diameter: '2.5',
    diameterUnit: 'm',
    height: '6',
    heightUnit: 'm',
    quantity: '1',
    ...extras(),
  };
}

export function createDefaultTube(): TubeInput {
  return {
    outerDiameter: '5',
    outerUnit: 'm',
    innerDiameter: '4',
    innerUnit: 'm',
    height: '6',
    heightUnit: 'cm',
    quantity: '1',
    ...extras(),
  };
}

export function createDefaultCurb(): CurbInput {
  return {
    curbDepth: '4',
    curbDepthUnit: 'cm',
    gutterWidth: '10',
    gutterWidthUnit: 'cm',
    curbHeight: '4',
    curbHeightUnit: 'cm',
    flagThickness: '5',
    flagThicknessUnit: 'cm',
    length: '10',
    lengthUnit: 'm',
    quantity: '1',
    ...extras(),
  };
}

export function createDefaultStairs(): StairsInput {
  return {
    run: '12',
    runUnit: 'cm',
    rise: '6',
    riseUnit: 'cm',
    width: '50',
    widthUnit: 'cm',
    platformDepth: '5',
    platformDepthUnit: 'cm',
    risers: '5',
    ...extras(),
  };
}

export function createBlankSlab(): SlabInput {
  return {
    ...createDefaultSlab(),
    length: '',
    width: '',
    height: '',
    quantity: '',
    densityKgM3: '',
    bagYieldM3: '',
  };
}

export function createBlankCylinder(): CylinderInput {
  return {
    ...createDefaultCylinder(),
    diameter: '',
    height: '',
    quantity: '',
    densityKgM3: '',
    bagYieldM3: '',
  };
}

export function createBlankTube(): TubeInput {
  return {
    ...createDefaultTube(),
    outerDiameter: '',
    innerDiameter: '',
    height: '',
    quantity: '',
    densityKgM3: '',
    bagYieldM3: '',
  };
}

export function createBlankCurb(): CurbInput {
  return {
    ...createDefaultCurb(),
    curbDepth: '',
    gutterWidth: '',
    curbHeight: '',
    flagThickness: '',
    length: '',
    quantity: '',
    densityKgM3: '',
    bagYieldM3: '',
  };
}

export function createBlankStairs(): StairsInput {
  return {
    ...createDefaultStairs(),
    run: '',
    rise: '',
    width: '',
    platformDepth: '',
    risers: '',
    densityKgM3: '',
    bagYieldM3: '',
  };
}

export { TYPICAL_CONCRETE_DENSITY_KG_M3 };
