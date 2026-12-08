import type { AreaUnit, LengthUnit } from './units';

export type AreaMode = 'pitch' | 'angle';

export interface AreaInput {
  mode: AreaMode;
  baseArea: string;
  baseUnit: AreaUnit;
  pitchRise: number; // 0–24 for x/12
  angleDeg: string;
  eaves: string;
  eavesUnit: LengthUnit;
  /** Approximate square footprint so eaves can expand both sides. */
  squareFootprintApprox: boolean;
  price: string;
  priceUnit: AreaUnit;
}

export interface MaterialInput {
  roofArea: string;
  roofUnit: AreaUnit;
  wasteEnabled: boolean;
  wastePercent: string;
  price: string;
  priceUnit: AreaUnit;
  packageEnabled: boolean;
  coveragePerPackage: string;
  coverageUnit: AreaUnit;
}

export interface AreaResult {
  baseAreaM2: number;
  baseAreaDisplay: number;
  baseUnit: AreaUnit;
  pitchRise: number | null;
  pitchLabel: string;
  angleDeg: number;
  slopeFactor: number;
  eavesApplied: boolean;
  eavesNote: string;
  roofAreaM2: number;
  roofAreaDisplay: number;
  cost: number | null;
  costLabel: string | null;
  primaryLabel: string;
  primaryValue: string;
  summaryText: string;
}

export interface MaterialResult {
  roofAreaM2: number;
  roofAreaDisplay: number;
  roofUnit: AreaUnit;
  wastePercent: number;
  wasteAreaM2: number;
  wasteAreaDisplay: number;
  requiredAreaM2: number;
  requiredAreaDisplay: number;
  cost: number | null;
  costLabel: string | null;
  packages: number | null;
  primaryLabel: string;
  primaryValue: string;
  summaryText: string;
}

export type AreaFieldErrors = {
  form?: string;
  baseArea?: string;
  angleDeg?: string;
  eaves?: string;
  price?: string;
};

export type MaterialFieldErrors = {
  form?: string;
  roofArea?: string;
  wastePercent?: string;
  price?: string;
  coveragePerPackage?: string;
};

export const MODEL_NOTE =
  'Roof area = base × slope factor √(1+(rise/run)²) or 1/cos(θ). Eaves need footprint dimensions; optional square-footprint mode is an estimate only.';

export const DISCLAIMER =
  'Educational roofing estimate—not a takeoff, structural design, or contractor bid.';

export const GUIDANCE_NOTE =
  'Estimate roof surface area from house base area and pitch (or angle), then estimate material coverage with optional waste, price, and packages.';

export function createDefaultAreaInput(): AreaInput {
  return {
    mode: 'pitch',
    baseArea: '200',
    baseUnit: 'm2',
    pitchRise: 6,
    angleDeg: '26.565',
    eaves: '0.5',
    eavesUnit: 'm',
    squareFootprintApprox: false,
    price: '',
    priceUnit: 'm2',
  };
}

export function createBlankAreaInput(): AreaInput {
  return {
    ...createDefaultAreaInput(),
    baseArea: '',
    angleDeg: '',
    eaves: '',
    price: '',
  };
}

export function createDefaultMaterialInput(): MaterialInput {
  return {
    roofArea: '200',
    roofUnit: 'm2',
    wasteEnabled: true,
    wastePercent: '10',
    price: '',
    priceUnit: 'm2',
    packageEnabled: false,
    coveragePerPackage: '',
    coverageUnit: 'm2',
  };
}

export function createBlankMaterialInput(): MaterialInput {
  return {
    ...createDefaultMaterialInput(),
    roofArea: '',
    wastePercent: '',
    price: '',
    coveragePerPackage: '',
    wasteEnabled: false,
    packageEnabled: false,
  };
}
