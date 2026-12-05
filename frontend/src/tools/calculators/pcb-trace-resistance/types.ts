/**
 * PCB Trace Resistance Calculator — R = ρ(T)·L/A with optional V/P.
 */

export const MODEL_NOTE =
  'Resistance uses R = ρ(T)·L/A in SI units. Ambient temperature is treated as the evaluation temperature for ρ(T)=ρ₀[1+α(T−T₀)] with T₀=20 °C by default. Voltage drop and power need an explicit current.';

export const DISCLAIMER =
  'Ideal rectangular copper cross-section. Real traces include etch undercut, plating variation, vias, and nonuniform heating. Validate critical PDN budgets with measured stack-up data.';

export const GUIDANCE_NOTE =
  'Enter W, L, T and ambient. Expand resistivity properties for ρ/α/T₀. Expand voltage drop and enter current for V and P. Defaults: 1 mm · 10 cm · 35 µm · 25 °C.';

export const COPPER_RESISTIVITY_20C = 1.724e-8;
export const COPPER_ALPHA = 0.00393;
export const REFERENCE_TEMP_C = 20;

export type DimUnit = 'um' | 'mm' | 'mil' | 'in';
export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type TempUnit = 'C' | 'F' | 'K';
export type ResistanceUnit = 'ohm' | 'mohm' | 'uohm' | 'kohm';
export type CurrentUnit = 'A' | 'mA';

export const DIM_UNITS: readonly { value: DimUnit; label: string }[] = [
  { value: 'mm', label: 'mm' },
  { value: 'um', label: 'µm' },
  { value: 'mil', label: 'mil' },
  { value: 'in', label: 'in' },
];

export const LENGTH_UNITS: readonly { value: LengthUnit; label: string }[] = [
  { value: 'mm', label: 'mm' },
  { value: 'cm', label: 'cm' },
  { value: 'm', label: 'm' },
  { value: 'in', label: 'in' },
  { value: 'ft', label: 'ft' },
];

export const TEMP_UNITS: readonly { value: TempUnit; label: string }[] = [
  { value: 'C', label: '°C' },
  { value: 'F', label: '°F' },
  { value: 'K', label: 'K' },
];

export const RES_UNITS: readonly { value: ResistanceUnit; label: string }[] = [
  { value: 'ohm', label: 'Ω' },
  { value: 'mohm', label: 'mΩ' },
  { value: 'uohm', label: 'µΩ' },
  { value: 'kohm', label: 'kΩ' },
];

export const CURRENT_UNITS: readonly { value: CurrentUnit; label: string }[] = [
  { value: 'A', label: 'A' },
  { value: 'mA', label: 'mA' },
];

export interface PcbTraceResistanceInput {
  width: string;
  widthUnit: DimUnit;
  length: string;
  lengthUnit: LengthUnit;
  thickness: string;
  thicknessUnit: DimUnit;
  ambient: string;
  ambientUnit: TempUnit;
  resistivity: string;
  alpha: string;
  t0: string;
  current: string;
  currentUnit: CurrentUnit;
  resistanceDisplayUnit: ResistanceUnit;
}

export interface PcbTraceResistanceResult {
  resistanceOhm: number;
  resistanceAtRefOhm: number;
  rhoT: number;
  areaMm2: number;
  areaM2: number;
  evalTempC: number;
  t0C: number;
  resistancePerMeter: number;
  conductanceS: number;
  voltageDropV: number | null;
  powerWV: number | null;
  currentDensityAPerMm2: number | null;
  currentA: number | null;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type PtrFieldErrors = {
  form?: string;
  width?: string;
  length?: string;
  thickness?: string;
  ambient?: string;
  resistivity?: string;
  alpha?: string;
  t0?: string;
  current?: string;
};

export function createEmptyInput(): PcbTraceResistanceInput {
  return {
    width: '1',
    widthUnit: 'mm',
    length: '10',
    lengthUnit: 'cm',
    thickness: '35',
    thicknessUnit: 'um',
    ambient: '25',
    ambientUnit: 'C',
    resistivity: String(COPPER_RESISTIVITY_20C),
    alpha: String(COPPER_ALPHA),
    t0: String(REFERENCE_TEMP_C),
    current: '',
    currentUnit: 'A',
    resistanceDisplayUnit: 'ohm',
  };
}

export function createBlankInput(): PcbTraceResistanceInput {
  return {
    ...createEmptyInput(),
    width: '',
    length: '',
    thickness: '',
    ambient: '',
    current: '',
  };
}
