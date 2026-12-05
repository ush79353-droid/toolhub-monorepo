export const MODEL_NOTE =
  'Radiated energy uses log₁₀(E)=1.5M+4.8 (E in joules)—an empirical estimate, not total earthquake energy. Mw=(2/3)(log₁₀(M₀)−9.1) with M₀ in N·m. Magnitude ≠ intensity (MMI).';

export const DISCLAIMER =
  'Educational seismology relationships only. Not an earthquake prediction, warning, or damage-assessment system.';

export const GUIDANCE_NOTE =
  'Enter magnitude for approximate radiated energy, compare two magnitudes, or compute Mw from seismic moment (or μ·A·D). Scales are not interchangeable.';

/** Display units for energy (internal base = joules). */
export const ENERGY_UNITS = [
  { value: 'J', label: 'J', factor: 1 },
  { value: 'kJ', label: 'kJ', factor: 1e3 },
  { value: 'MJ', label: 'MJ', factor: 1e6 },
  { value: 'GJ', label: 'GJ', factor: 1e9 },
  { value: 'TJ', label: 'TJ', factor: 1e12 },
  { value: 'PJ', label: 'PJ', factor: 1e15 },
] as const;

export type EnergyUnit = (typeof ENERGY_UNITS)[number]['value'];

export const SHEAR_MODULUS_UNITS = [
  { value: 'Pa', label: 'Pa', toPa: 1 },
  { value: 'GPa', label: 'GPa', toPa: 1e9 },
] as const;

export type ShearModulusUnit = (typeof SHEAR_MODULUS_UNITS)[number]['value'];

export const AREA_UNITS = [
  { value: 'm2', label: 'm²', toM2: 1 },
  { value: 'km2', label: 'km²', toM2: 1e6 },
] as const;

export type AreaUnit = (typeof AREA_UNITS)[number]['value'];

export const SLIP_UNITS = [
  { value: 'm', label: 'm', toM: 1 },
  { value: 'cm', label: 'cm', toM: 0.01 },
  { value: 'km', label: 'km', toM: 1000 },
] as const;

export type SlipUnit = (typeof SLIP_UNITS)[number]['value'];

export type MomentInputMode = 'moment' | 'components';

export interface EarthquakeInput {
  /** Magnitude for energy estimate (empirical radiated-energy relation). */
  magnitude: string;
  energyUnit: EnergyUnit;
  /** Comparison magnitudes */
  magnitude1: string;
  magnitude2: string;
  momentMode: MomentInputMode;
  seismicMoment: string;
  shearModulus: string;
  shearModulusUnit: ShearModulusUnit;
  ruptureArea: string;
  areaUnit: AreaUnit;
  averageSlip: string;
  slipUnit: SlipUnit;
}

export interface EnergyResult {
  magnitude: number;
  energyJoules: number;
  energyFormatted: string;
  energyInSelectedUnit: number;
  energyUnit: EnergyUnit;
}

export interface CompareResult {
  magnitude1: number;
  magnitude2: number;
  deltaM: number;
  energyRatio: number;
  amplitudeRatioApprox: number;
  energyRatioFormatted: string;
}

export interface MomentResult {
  seismicMomentNm: number;
  momentMagnitude: number;
  momentFormatted: string;
  mwFormatted: string;
  fromComponents: boolean;
}

export interface EarthquakeResult {
  energy: EnergyResult | null;
  compare: CompareResult | null;
  moment: MomentResult | null;
  modelNote: string;
  disclaimer: string;
}

export type EarthquakeFieldErrors = {
  form?: string;
  magnitude?: string;
  magnitude1?: string;
  magnitude2?: string;
  seismicMoment?: string;
  shearModulus?: string;
  ruptureArea?: string;
  averageSlip?: string;
};

/** Fixture: M 6.0 → E = 10^13.8 J; compare 5 vs 6; μ=30 GPa, A=100 km², D=1 m. */
export function createEmptyInput(): EarthquakeInput {
  return {
    magnitude: '6',
    energyUnit: 'TJ',
    magnitude1: '5',
    magnitude2: '6',
    momentMode: 'components',
    seismicMoment: '',
    shearModulus: '30',
    shearModulusUnit: 'GPa',
    ruptureArea: '100',
    areaUnit: 'km2',
    averageSlip: '1',
    slipUnit: 'm',
  };
}

export function createBlankInput(): EarthquakeInput {
  return {
    magnitude: '',
    energyUnit: 'TJ',
    magnitude1: '',
    magnitude2: '',
    momentMode: 'components',
    seismicMoment: '',
    shearModulus: '',
    shearModulusUnit: 'GPa',
    ruptureArea: '',
    areaUnit: 'km2',
    averageSlip: '',
    slipUnit: 'm',
  };
}
