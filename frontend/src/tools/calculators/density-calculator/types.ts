/**
 * Density Calculator — solve density, volume, or mass (ρ = m / V).
 */

export type DensityMode = 'density' | 'volume' | 'mass';

export type MassUnit = 'kg' | 'g' | 'mg' | 't' | 'lb' | 'oz' | 'st';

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

export type DensityUnit =
  | 'kg_m3'
  | 'kg_cm3'
  | 'g_m3'
  | 'g_cm3'
  | 'kg_L'
  | 'g_L'
  | 'g_mL'
  | 'lb_ft3'
  | 'lb_in3';

export interface DensityInput {
  mode: DensityMode;
  mass: string;
  massUnit: MassUnit;
  volume: string;
  volumeUnit: VolumeUnit;
  density: string;
  densityUnit: DensityUnit;
  /** Output unit for the calculated variable */
  resultMassUnit: MassUnit;
  resultVolumeUnit: VolumeUnit;
  resultDensityUnit: DensityUnit;
}

export interface DensityResult {
  mode: DensityMode;
  massKg: number;
  volumeM3: number;
  densityKgPerM3: number;
  displayValue: number;
  displayUnit: string;
  primaryLabel: string;
  formulaUsed: string;
  breakdown: string;
  summaryText: string;
  inputs: {
    mass?: number;
    massUnit?: MassUnit;
    volume?: number;
    volumeUnit?: VolumeUnit;
    density?: number;
    densityUnit?: DensityUnit;
  };
}

export interface DensityFieldErrors {
  form?: string;
  mass?: string;
  volume?: string;
  density?: string;
}

export const MODEL_NOTE =
  'Enter any two values for the selected mode. Values convert to kg, m³, and kg/m³ before solving, then convert to your result unit.';

export const DISCLAIMER =
  'Educational density helper. Real materials vary with temperature, pressure, purity, and packing.';

export const GUIDANCE_NOTE =
  'Please provide any two values in the fields below to calculate the third value in the density equation.';

export const EMPTY_RESULT_MESSAGE =
  'Enter the two known values for the selected mode, then Calculate.';

export function createDefaultInput(): DensityInput {
  return {
    mode: 'density',
    mass: '8900',
    massUnit: 'kg',
    volume: '1',
    volumeUnit: 'm3',
    density: '8900',
    densityUnit: 'kg_m3',
    resultMassUnit: 'kg',
    resultVolumeUnit: 'm3',
    resultDensityUnit: 'kg_m3',
  };
}

export function createBlankInput(mode: DensityMode = 'density'): DensityInput {
  return {
    mode,
    mass: '',
    massUnit: 'kg',
    volume: '',
    volumeUnit: 'm3',
    density: '',
    densityUnit: 'kg_m3',
    resultMassUnit: 'kg',
    resultVolumeUnit: 'm3',
    resultDensityUnit: 'kg_m3',
  };
}

export const MODE_LABEL: Record<DensityMode, string> = {
  density: 'Find Density',
  volume: 'Find Volume',
  mass: 'Find Mass',
};

export const MODE_FORMULA: Record<DensityMode, string> = {
  density: 'ρ = m / V',
  volume: 'V = m / ρ',
  mass: 'm = ρ × V',
};

export const MASS_UNIT_LABEL: Record<MassUnit, string> = {
  kg: 'kilogram [kg]',
  g: 'gram [g]',
  mg: 'milligram [mg]',
  t: 'metric tonne [t]',
  lb: 'pound [lb]',
  oz: 'ounce [oz]',
  st: 'stone [st]',
};

export const MASS_UNIT_SHORT: Record<MassUnit, string> = {
  kg: 'kg',
  g: 'g',
  mg: 'mg',
  t: 't',
  lb: 'lb',
  oz: 'oz',
  st: 'st',
};

export const VOLUME_UNIT_LABEL: Record<VolumeUnit, string> = {
  m3: 'cubic meter [m³]',
  cm3: 'cubic centimeter [cm³]',
  mm3: 'cubic millimeter [mm³]',
  L: 'liter [L]',
  mL: 'milliliter [mL]',
  ft3: 'cubic foot [ft³]',
  in3: 'cubic inch [in³]',
  gal: 'US gallon [US gal]',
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

export const DENSITY_UNIT_LABEL: Record<DensityUnit, string> = {
  kg_m3: 'kilogram/cubic meter [kg/m³]',
  kg_cm3: 'kilogram/cubic centimeter [kg/cm³]',
  g_m3: 'gram/cubic meter [g/m³]',
  g_cm3: 'gram/cubic centimeter [g/cm³]',
  kg_L: 'kilogram/liter [kg/L]',
  g_L: 'gram/liter [g/L]',
  g_mL: 'gram/milliliter [g/mL]',
  lb_ft3: 'pound/cubic foot [lb/ft³]',
  lb_in3: 'pound/cubic inch [lb/in³]',
};

export const DENSITY_UNIT_SHORT: Record<DensityUnit, string> = {
  kg_m3: 'kg/m³',
  kg_cm3: 'kg/cm³',
  g_m3: 'g/m³',
  g_cm3: 'g/cm³',
  kg_L: 'kg/L',
  g_L: 'g/L',
  g_mL: 'g/mL',
  lb_ft3: 'lb/ft³',
  lb_in3: 'lb/in³',
};

/** Density units shown for Find Mass (per brief). */
export const MASS_MODE_DENSITY_UNITS: readonly DensityUnit[] = [
  'kg_m3',
  'g_cm3',
  'g_m3',
  'kg_L',
  'g_mL',
  'lb_ft3',
  'lb_in3',
];

/** Volume units shown for Find Mass (per brief; no yd³). */
export const MASS_MODE_VOLUME_UNITS: readonly VolumeUnit[] = [
  'm3',
  'cm3',
  'mm3',
  'L',
  'mL',
  'ft3',
  'in3',
  'gal',
];

/** Mass units for Find Volume (per brief; no stone). */
export const VOLUME_MODE_MASS_UNITS: readonly MassUnit[] = [
  'kg',
  'g',
  'mg',
  't',
  'lb',
  'oz',
];
