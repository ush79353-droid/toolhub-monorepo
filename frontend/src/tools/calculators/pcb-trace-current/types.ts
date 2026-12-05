/**
 * PCB Trace Current Calculator — IPC-2221 empirical current capacity.
 */

export const MODEL_NOTE =
  'IPC-2221 empirical model: I = k·ΔT^0.44·A^0.725 with A in mil². External k=0.048, internal k=0.024. Approximates allowable current for a given temperature rise—not a full thermal FEM.';

export const DISCLAIMER =
  'Educational IPC-2221 approximation. Real boards depend on copper weight, planes, vias, airflow, and adjacent heating. Confirm critical designs against IPC-2152 / fab guidelines.';

export const GUIDANCE_NOTE =
  'Select internal or external copper, enter width, thickness, and allowed ΔT. Expand additional inputs for ambient, length, and resistivity. Defaults: internal · 1 mm · 35 µm · ΔT 10 °C.';

/** Copper resistivity at 20 °C (Ω·m). */
export const COPPER_RESISTIVITY_20C = 1.724e-8;
/** Copper temperature coefficient of resistance (1/°C). */
export const COPPER_ALPHA = 0.00393;

export type TraceLocation = 'internal' | 'external';

export type DimUnit = 'um' | 'mm' | 'mil' | 'in';
export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';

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

export interface PcbTraceCurrentInput {
  location: TraceLocation;
  width: string;
  widthUnit: DimUnit;
  thickness: string;
  thicknessUnit: DimUnit;
  deltaT: string;
  ambient: string;
  length: string;
  lengthUnit: LengthUnit;
  resistivity: string;
  alpha: string;
}

export interface PcbTraceCurrentResult {
  location: TraceLocation;
  maxCurrentA: number;
  areaMm2: number;
  areaMil2: number;
  operatingTempC: number;
  resistanceOhm: number | null;
  voltageDropV: number | null;
  powerWV: number | null;
  currentDensityAPerMm2: number;
  k: number;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type PtcFieldErrors = {
  form?: string;
  width?: string;
  thickness?: string;
  deltaT?: string;
  ambient?: string;
  length?: string;
  resistivity?: string;
  alpha?: string;
};

export function createEmptyInput(): PcbTraceCurrentInput {
  return {
    location: 'internal',
    width: '1',
    widthUnit: 'mm',
    thickness: '35',
    thicknessUnit: 'um',
    deltaT: '10',
    ambient: '25',
    length: '',
    lengthUnit: 'mm',
    resistivity: String(COPPER_RESISTIVITY_20C),
    alpha: String(COPPER_ALPHA),
  };
}

export function createBlankInput(): PcbTraceCurrentInput {
  return {
    ...createEmptyInput(),
    width: '',
    thickness: '',
    deltaT: '',
    ambient: '',
    length: '',
    resistivity: String(COPPER_RESISTIVITY_20C),
    alpha: String(COPPER_ALPHA),
  };
}
