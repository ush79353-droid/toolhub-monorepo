/**
 * Bean Bag Filling Calculator — geometric volume × bulk density estimates.
 * Densities are illustrative defaults, not product specs.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type MassUnit = 'g' | 'kg' | 'oz' | 'lb';
export type DensityUnit = 'kg/m3' | 'g/L' | 'lb/ft3';

export type BeanBagShape =
  | 'rectangular'
  | 'cylindrical'
  | 'spherical'
  | 'custom';

export type FillingMaterial =
  | 'eps'
  | 'memory-foam'
  | 'polyurethane-foam'
  | 'polyester'
  | 'custom';

export type CalcMode = 'new-fill' | 'refill';

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'in',
  ft: 'ft',
};

export const LENGTH_UNITS: readonly LengthUnit[] = [
  'mm',
  'cm',
  'm',
  'in',
  'ft',
];

export const MASS_UNIT_LABELS: Record<MassUnit, string> = {
  g: 'g',
  kg: 'kg',
  oz: 'oz',
  lb: 'lb',
};

export const MASS_UNITS: readonly MassUnit[] = ['g', 'kg', 'oz', 'lb'];

export const DENSITY_UNIT_LABELS: Record<DensityUnit, string> = {
  'kg/m3': 'kg/m³',
  'g/L': 'g/L',
  'lb/ft3': 'lb/ft³',
};

export const DENSITY_UNITS: readonly DensityUnit[] = [
  'kg/m3',
  'g/L',
  'lb/ft3',
];

export const SHAPE_LABELS: Record<BeanBagShape, string> = {
  rectangular: 'Rectangular / box',
  cylindrical: 'Cylindrical',
  spherical: 'Spherical',
  custom: 'Custom volume',
};

export const MATERIAL_LABELS: Record<FillingMaterial, string> = {
  eps: 'EPS bean bag beads',
  'memory-foam': 'Shredded memory foam',
  'polyurethane-foam': 'Polyurethane foam pieces',
  polyester: 'Polyester fiberfill',
  custom: 'Custom material',
};

/** Illustrative bulk densities kg/m³ — not verified product specs. */
export const MATERIAL_DEFAULT_DENSITY_KG_M3: Record<FillingMaterial, number> = {
  eps: 20,
  'memory-foam': 40,
  'polyurethane-foam': 30,
  polyester: 15,
  custom: 20,
};

export interface BeanBagFillingInput {
  mode: CalcMode;
  shape: BeanBagShape;
  fillingMaterial: FillingMaterial;
  lengthUnit: LengthUnit;
  length: string;
  width: string;
  height: string;
  diameter: string;
  customVolumeLiters: string;
  density: string;
  densityUnit: DensityUnit;
  targetFillPercent: string;
  currentFillPercent: string;
  packageWeight: string;
  packageMassUnit: MassUnit;
  showCost: boolean;
  packagePrice: string;
  currency: SupportedCurrency;
  showAdvancedShape: boolean;
}

export interface BeanBagFillingResult {
  shape: BeanBagShape;
  fillingMaterial: FillingMaterial;
  mode: CalcMode;
  geometricVolumeM3: number;
  geometricVolumeLiters: number;
  geometricVolumeCm3: number;
  targetFillPercent: number;
  currentFillPercent: number | null;
  requiredFillVolumeM3: number;
  requiredFillMassKg: number;
  packageWeightKg: number;
  exactPackageCount: number;
  purchasePackageCount: number;
  refillVolumeM3: number | null;
  refillMassKg: number | null;
  estimatedCost: number | null;
  currency: SupportedCurrency;
  densityKgPerM3: number;
  formulaSteps: string[];
  warnings: string[];
  lengthUnit: LengthUnit;
  packageMassUnit: MassUnit;
}

export type BeanBagFillingFieldErrors = {
  length?: string;
  width?: string;
  height?: string;
  diameter?: string;
  customVolumeLiters?: string;
  density?: string;
  targetFillPercent?: string;
  currentFillPercent?: string;
  packageWeight?: string;
  packagePrice?: string;
  form?: string;
};

export function createEmptyInput(): BeanBagFillingInput {
  return {
    mode: 'new-fill',
    shape: 'rectangular',
    fillingMaterial: 'eps',
    lengthUnit: 'cm',
    length: '70',
    width: '60',
    height: '50',
    diameter: '',
    customVolumeLiters: '',
    density: '20',
    densityUnit: 'kg/m3',
    targetFillPercent: '100',
    currentFillPercent: '50',
    packageWeight: '1',
    packageMassUnit: 'kg',
    showCost: false,
    packagePrice: '',
    currency: 'USD',
    showAdvancedShape: false,
  };
}

export function createBlankInput(): BeanBagFillingInput {
  return {
    ...createEmptyInput(),
    length: '',
    width: '',
    height: '',
    diameter: '',
    customVolumeLiters: '',
    density: '',
    targetFillPercent: '',
    currentFillPercent: '',
    packageWeight: '',
    packagePrice: '',
  };
}
