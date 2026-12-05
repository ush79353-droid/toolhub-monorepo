/**
 * PCB Trace Width Calculator — IPC-2221 required width from current.
 */

export const MODEL_NOTE =
  'IPC-2221 empirical model: A = (I / (k·ΔT^0.44))^(1/0.725) with A in mil²; W = A/T. External k=0.048, internal k=0.024. Approximates minimum width for a given current and temperature rise—not a full thermal FEM.';

export const DISCLAIMER =
  'Educational IPC-2221 approximation. Real boards depend on copper weight, planes, vias, airflow, and adjacent heating. Confirm critical designs against IPC-2152 / fab guidelines.';

export const GUIDANCE_NOTE =
  'Select internal or external copper, enter max current, thickness, and allowed ΔT. Expand additional inputs for ambient, length, and resistivity. Defaults: internal · 1 A · 1 oz · ΔT 10 °C.';

/** 1 oz/ft² copper weight → physical thickness (mm). Documented convention. */
export const OZ_FT2_TO_MM = 0.035;

/** Copper resistivity at 20 °C (Ω·m). */
export const COPPER_RESISTIVITY_20C = 1.724e-8;
/** Copper temperature coefficient of resistance (1/°C). */
export const COPPER_ALPHA = 0.00393;

export type TraceLocation = 'internal' | 'external';

export type CurrentUnit = 'A' | 'mA';
export type ThicknessUnit = 'oz' | 'um' | 'mm' | 'mil';
export type WidthUnit = 'mil' | 'mm' | 'um' | 'in';
export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type TempUnit = 'C' | 'F' | 'K';
export type DeltaTUnit = 'C' | 'Fdiff' | 'Kdiff';

export const CURRENT_UNITS: readonly { value: CurrentUnit; label: string }[] = [
  { value: 'A', label: 'A' },
  { value: 'mA', label: 'mA' },
];

export const THICKNESS_UNITS: readonly {
  value: ThicknessUnit;
  label: string;
}[] = [
  { value: 'oz', label: 'oz/ft²' },
  { value: 'um', label: 'µm' },
  { value: 'mm', label: 'mm' },
  { value: 'mil', label: 'mil' },
];

export const WIDTH_UNITS: readonly { value: WidthUnit; label: string }[] = [
  { value: 'mil', label: 'mil' },
  { value: 'mm', label: 'mm' },
  { value: 'um', label: 'µm' },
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

export const DELTA_T_UNITS: readonly {
  value: DeltaTUnit;
  label: string;
}[] = [
  { value: 'C', label: '°C' },
  { value: 'Fdiff', label: 'Δ°F' },
  { value: 'Kdiff', label: 'ΔK' },
];

export interface PcbTraceWidthInput {
  location: TraceLocation;
  current: string;
  currentUnit: CurrentUnit;
  thickness: string;
  thicknessUnit: ThicknessUnit;
  deltaT: string;
  deltaTUnit: DeltaTUnit;
  ambient: string;
  ambientUnit: TempUnit;
  length: string;
  lengthUnit: LengthUnit;
  resistivity: string;
  alpha: string;
  t0: string;
  widthDisplayUnit: WidthUnit;
}

export interface PcbTraceWidthResult {
  location: TraceLocation;
  currentA: number;
  widthMil: number;
  widthMm: number;
  widthUm: number;
  widthIn: number;
  areaMil2: number;
  areaMm2: number;
  thicknessMil: number;
  thicknessMm: number;
  operatingTempC: number;
  ambientC: number;
  deltaTC: number;
  /** Reverse IPC-2221 current from required A (should match input). */
  verifiedCurrentA: number;
  resistanceOhm: number | null;
  voltageDropV: number | null;
  powerWV: number | null;
  k: number;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type PtwFieldErrors = {
  form?: string;
  current?: string;
  thickness?: string;
  deltaT?: string;
  ambient?: string;
  length?: string;
  resistivity?: string;
  alpha?: string;
  t0?: string;
};

export function createEmptyInput(): PcbTraceWidthInput {
  return {
    location: 'internal',
    current: '1',
    currentUnit: 'A',
    thickness: '1',
    thicknessUnit: 'oz',
    deltaT: '10',
    deltaTUnit: 'C',
    ambient: '25',
    ambientUnit: 'C',
    length: '',
    lengthUnit: 'mm',
    resistivity: String(COPPER_RESISTIVITY_20C),
    alpha: String(COPPER_ALPHA),
    t0: '20',
    widthDisplayUnit: 'mil',
  };
}

export function createBlankInput(): PcbTraceWidthInput {
  return {
    ...createEmptyInput(),
    current: '',
    thickness: '',
    deltaT: '',
    ambient: '',
    length: '',
    resistivity: String(COPPER_RESISTIVITY_20C),
    alpha: String(COPPER_ALPHA),
    t0: '20',
  };
}
