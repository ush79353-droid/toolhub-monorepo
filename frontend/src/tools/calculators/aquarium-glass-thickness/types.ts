/**
 * Aquarium Glass Thickness Calculator — preliminary plate-theory estimates.
 */

import type { LengthUnit } from './units';

export type { LengthUnit };

export type GlassType = 'annealed' | 'tempered' | 'laminated' | 'custom';
export type BottomSupport = 'full' | 'perimeter';
export type ResultStatus = 'info' | 'caution' | 'warning';

export const DISCLAIMER =
  'This calculator provides preliminary estimates only. Aquarium glass selection depends on glass quality, panel dimensions, bracing, support conditions, manufacturing tolerances, and construction methods. Verify the design with a qualified aquarium or structural engineering professional before building or filling an aquarium.';

export const MODEL_NOTE =
  'Wall and perimeter-supported bottom thickness use classical thin-plate formulas (Roark-style) for rectangular plates with four edges supported under equivalent uniform pressure. Vertical walls use average hydrostatic pressure ρgH/2. Characteristic glass tensile strengths are typical published soda-lime values; safety factor multiplies load. Not a substitute for ASTM/EN glass design or manufacturer data.';

export const GUIDANCE_NOTE =
  'Enter tank dimensions and safety factor, then Calculate. Expand density and deflection sections for assumptions.';

/** Typical soda-lime float glass Young’s modulus (Pa). */
export const E_GLASS_PA = 71.7e9;

/** Characteristic tensile strengths before SF on load (Pa). */
export const GLASS_STRENGTH_PA: Record<Exclude<GlassType, 'custom'>, number> = {
  annealed: 19.2e6, // ~2,800 psi common aquarium design reference
  tempered: 48.0e6, // ~7,000 psi approximate fully tempered
  laminated: 19.2e6, // conservative — treat like annealed
};

export const DEFAULT_WATER_DENSITY = 1000;
export const DEFAULT_GLASS_DENSITY = 2500;
export const DEFAULT_SAFETY_FACTOR = 3.8;
export const DEFAULT_CUSTOM_STRENGTH_MPA = 19.2;

/** Common float stock thicknesses (m), ascending. */
export const STOCK_THICKNESS_M = [
  0.003, 0.004, 0.005, 0.006, 0.008, 0.01, 0.012, 0.015, 0.019, 0.022, 0.025,
  0.032, 0.038,
] as const;

export interface AquariumGlassInput {
  length: string;
  lengthUnit: LengthUnit;
  width: string;
  widthUnit: LengthUnit;
  height: string;
  heightUnit: LengthUnit;
  /** Water depth; empty → use height. */
  waterDepth: string;
  waterDepthUnit: LengthUnit;
  safetyFactor: string;
  glassType: GlassType;
  customStrengthMpa: string;
  bottomSupport: BottomSupport;
  waterDensity: string;
  glassDensity: string;
  /** Optional extra dry weight (kg). */
  extraWeightKg: string;
  densitiesOpen: boolean;
  deflectionOpen: boolean;
}

export interface PanelThicknessResult {
  panel: 'front' | 'back' | 'left' | 'right' | 'bottom';
  spanShortM: number;
  spanLongM: number;
  aspectRatio: number;
  betaStress: number;
  alphaDeflection: number;
  pressurePa: number;
  thicknessCalcM: number;
  thicknessStockM: number;
  deflectionM: number;
  status: ResultStatus;
  note: string;
}

export interface AquariumGlassResult {
  lengthM: number;
  widthM: number;
  heightM: number;
  waterDepthM: number;
  safetyFactor: number;
  glassType: GlassType;
  strengthPa: number;
  eGlassPa: number;
  waterDensity: number;
  glassDensity: number;
  bottomSupport: BottomSupport;
  volumeM3: number;
  volumeL: number;
  volumeUssgal: number;
  netWaterAreaM2: number;
  hydrostaticMaxPa: number;
  panels: PanelThicknessResult[];
  wallThicknessStockM: number;
  bottomThicknessStockM: number;
  glassVolumeM3: number;
  glassWeightKg: number;
  waterWeightKg: number;
  extraWeightKg: number;
  totalWeightKg: number;
  overallStatus: ResultStatus;
  assumptions: string[];
  warnings: string[];
  summaryText: string;
}

export interface FieldErrors {
  form?: string;
  length?: string;
  width?: string;
  height?: string;
  waterDepth?: string;
  safetyFactor?: string;
  customStrengthMpa?: string;
  waterDensity?: string;
  glassDensity?: string;
  extraWeightKg?: string;
}

export function createDefaultInput(): AquariumGlassInput {
  return {
    length: '48',
    lengthUnit: 'in',
    width: '18',
    widthUnit: 'in',
    height: '24',
    heightUnit: 'in',
    waterDepth: '',
    waterDepthUnit: 'in',
    safetyFactor: String(DEFAULT_SAFETY_FACTOR),
    glassType: 'annealed',
    customStrengthMpa: String(DEFAULT_CUSTOM_STRENGTH_MPA),
    bottomSupport: 'full',
    waterDensity: String(DEFAULT_WATER_DENSITY),
    glassDensity: String(DEFAULT_GLASS_DENSITY),
    extraWeightKg: '',
    densitiesOpen: false,
    deflectionOpen: false,
  };
}

export function createBlankInput(): AquariumGlassInput {
  return {
    length: '',
    lengthUnit: 'in',
    width: '',
    widthUnit: 'in',
    height: '',
    heightUnit: 'in',
    waterDepth: '',
    waterDepthUnit: 'in',
    safetyFactor: '',
    glassType: 'annealed',
    customStrengthMpa: String(DEFAULT_CUSTOM_STRENGTH_MPA),
    bottomSupport: 'full',
    waterDensity: String(DEFAULT_WATER_DENSITY),
    glassDensity: String(DEFAULT_GLASS_DENSITY),
    extraWeightKg: '',
    densitiesOpen: false,
    deflectionOpen: false,
  };
}
