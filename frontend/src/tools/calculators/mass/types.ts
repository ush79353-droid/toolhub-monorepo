/**
 * Mass Calculator — m = ρ × V with multi-unit density, volume, and mass.
 */

export type DensityUnit =
  | 'kg_m3'
  | 'g_cm3'
  | 'g_m3'
  | 'kg_L'
  | 'g_mL'
  | 'mg_cm3'
  | 'lb_ft3'
  | 'lb_in3';

export type VolumeUnit =
  | 'm3'
  | 'cm3'
  | 'mm3'
  | 'L'
  | 'mL'
  | 'ft3'
  | 'in3'
  | 'gal'
  | 'yd3';

export type MassOutputUnit = 'kg' | 'g' | 'mg' | 't' | 'lb' | 'oz' | 'st';

export interface MassInput {
  density: string;
  densityUnit: DensityUnit;
  volume: string;
  volumeUnit: VolumeUnit;
  massUnit: MassOutputUnit;
}

export interface MassResult {
  densityInput: number;
  densityUnit: DensityUnit;
  volumeInput: number;
  volumeUnit: VolumeUnit;
  densityKgPerM3: number;
  volumeM3: number;
  massKg: number;
  massDisplay: number;
  massUnit: MassOutputUnit;
  formulaUsed: string;
  breakdown: string;
  summaryText: string;
}

export interface MassFieldErrors {
  form?: string;
  density?: string;
  volume?: string;
}

export const MODEL_NOTE =
  'Density and volume convert to kg/m³ and m³ before multiplying. The result converts to your selected mass unit.';

export const DISCLAIMER =
  'Educational mass helper using m = ρ × V. Real materials may vary with temperature, purity, and packing.';

export const GUIDANCE_NOTE =
  'This is a basic mass calculator based on density and volume. Results support many common units.';

export const EMPTY_RESULT_MESSAGE =
  'Enter density and volume, then Calculate.';

export function createDefaultInput(): MassInput {
  return {
    density: '8900',
    densityUnit: 'kg_m3',
    volume: '1',
    volumeUnit: 'm3',
    massUnit: 'kg',
  };
}

export function createBlankInput(): MassInput {
  return {
    density: '',
    densityUnit: 'kg_m3',
    volume: '',
    volumeUnit: 'm3',
    massUnit: 'kg',
  };
}

export const DENSITY_UNIT_LABEL: Record<DensityUnit, string> = {
  kg_m3: 'kilogram/cubic meter [kg/m³]',
  g_cm3: 'gram/cubic centimeter [g/cm³]',
  g_m3: 'gram/cubic meter [g/m³]',
  kg_L: 'kilogram/liter [kg/L]',
  g_mL: 'gram/milliliter [g/mL]',
  mg_cm3: 'milligram/cubic centimeter [mg/cm³]',
  lb_ft3: 'pound/cubic foot [lb/ft³]',
  lb_in3: 'pound/cubic inch [lb/in³]',
};

export const DENSITY_UNIT_SHORT: Record<DensityUnit, string> = {
  kg_m3: 'kg/m³',
  g_cm3: 'g/cm³',
  g_m3: 'g/m³',
  kg_L: 'kg/L',
  g_mL: 'g/mL',
  mg_cm3: 'mg/cm³',
  lb_ft3: 'lb/ft³',
  lb_in3: 'lb/in³',
};

export const VOLUME_UNIT_LABEL: Record<VolumeUnit, string> = {
  m3: 'cubic meter [m³]',
  cm3: 'cubic centimeter [cm³]',
  mm3: 'cubic millimeter [mm³]',
  L: 'liter [L]',
  mL: 'milliliter [mL]',
  ft3: 'cubic foot [ft³]',
  in3: 'cubic inch [in³]',
  gal: 'gallon [US gal]',
  yd3: 'cubic yard [yd³]',
};

export const VOLUME_UNIT_SHORT: Record<VolumeUnit, string> = {
  m3: 'm³',
  cm3: 'cm³',
  mm3: 'mm³',
  L: 'L',
  mL: 'mL',
  ft3: 'ft³',
  in3: 'in³',
  gal: 'US gal',
  yd3: 'yd³',
};

export const MASS_UNIT_LABEL: Record<MassOutputUnit, string> = {
  kg: 'Kilogram (kg)',
  g: 'Gram (g)',
  mg: 'Milligram (mg)',
  t: 'Metric tonne (t)',
  lb: 'Pound (lb)',
  oz: 'Ounce (oz)',
  st: 'Stone (st)',
};

export const MASS_UNIT_SHORT: Record<MassOutputUnit, string> = {
  kg: 'kg',
  g: 'g',
  mg: 'mg',
  t: 't',
  lb: 'lb',
  oz: 'oz',
  st: 'st',
};
