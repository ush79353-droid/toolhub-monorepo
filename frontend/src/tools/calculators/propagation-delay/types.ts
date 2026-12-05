/**
 * Propagation Delay Calculator — t = d / (c × VF).
 */

export const SPEED_OF_LIGHT_MPS = 299_792_458;

export const MODEL_NOTE =
  'Propagation delay t = d / (c × VF) with c = 299,792,458 m/s. Material velocity factors are typical engineering approximations—cable construction and frequency shift the real VF.';

export const DISCLAIMER =
  'Educational estimate of one-way medium delay only. Total network latency also includes transmission, processing, and queuing delay.';

export const GUIDANCE_NOTE =
  'Enter distance, pick a dielectric (or Custom VF), and read speed and delay. Defaults: 100 m · Polyethylene · VF 0.66.';

export type DielectricMaterial =
  | 'air'
  | 'vacuum'
  | 'pe'
  | 'pvc'
  | 'ptfe'
  | 'foam_pe'
  | 'solid_pe'
  | 'fr4'
  | 'custom';

/** Typical VF references (approximate; not universal constants). */
export const MATERIAL_VF: Record<
  Exclude<DielectricMaterial, 'custom'>,
  number
> = {
  vacuum: 1,
  air: 0.9997,
  pe: 0.66,
  pvc: 0.65,
  ptfe: 0.695,
  foam_pe: 0.8,
  solid_pe: 0.66,
  fr4: 0.5,
};

export const MATERIAL_OPTIONS: readonly {
  value: DielectricMaterial;
  label: string;
}[] = [
  { value: 'air', label: 'Air' },
  { value: 'vacuum', label: 'Vacuum' },
  { value: 'pe', label: 'Polyethylene (PE)' },
  { value: 'pvc', label: 'Polyvinyl chloride (PVC)' },
  { value: 'ptfe', label: 'PTFE (Teflon)' },
  { value: 'foam_pe', label: 'Foam polyethylene' },
  { value: 'solid_pe', label: 'Solid polyethylene' },
  { value: 'fr4', label: 'FR-4' },
  { value: 'custom', label: 'Custom material' },
];

export type DistanceUnit =
  | 'nm'
  | 'um'
  | 'mm'
  | 'cm'
  | 'm'
  | 'km'
  | 'in'
  | 'ft'
  | 'yd'
  | 'mi';

export type SpeedUnit = 'mps' | 'kmps' | 'kmph' | 'mips' | 'miph';
export type TimeUnit = 's' | 'ms' | 'us' | 'ns' | 'ps';

export const DISTANCE_UNITS: readonly {
  value: DistanceUnit;
  label: string;
}[] = [
  { value: 'nm', label: 'nm' },
  { value: 'um', label: 'μm' },
  { value: 'mm', label: 'mm' },
  { value: 'cm', label: 'cm' },
  { value: 'm', label: 'm' },
  { value: 'km', label: 'km' },
  { value: 'in', label: 'in' },
  { value: 'ft', label: 'ft' },
  { value: 'yd', label: 'yd' },
  { value: 'mi', label: 'mi' },
];

export const SPEED_UNITS: readonly { value: SpeedUnit; label: string }[] = [
  { value: 'mps', label: 'm/s' },
  { value: 'kmps', label: 'km/s' },
  { value: 'kmph', label: 'km/h' },
  { value: 'mips', label: 'mi/s' },
  { value: 'miph', label: 'mi/h' },
];

export const TIME_UNITS: readonly { value: TimeUnit; label: string }[] = [
  { value: 's', label: 's' },
  { value: 'ms', label: 'ms' },
  { value: 'us', label: 'μs' },
  { value: 'ns', label: 'ns' },
  { value: 'ps', label: 'ps' },
];

export interface PropagationDelayInput {
  distance: string;
  distanceUnit: DistanceUnit;
  material: DielectricMaterial;
  velocityFactor: string;
  speedDisplayUnit: SpeedUnit;
  delayDisplayUnit: TimeUnit | 'auto';
}

export interface PropagationDelayResult {
  distanceM: number;
  material: DielectricMaterial;
  velocityFactor: number;
  speedMps: number;
  delayS: number;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type PdFieldErrors = {
  form?: string;
  distance?: string;
  velocityFactor?: string;
};

export function createEmptyInput(): PropagationDelayInput {
  return {
    distance: '100',
    distanceUnit: 'm',
    material: 'pe',
    velocityFactor: String(MATERIAL_VF.pe),
    speedDisplayUnit: 'mps',
    delayDisplayUnit: 'auto',
  };
}

export function createBlankInput(): PropagationDelayInput {
  return {
    ...createEmptyInput(),
    distance: '',
    velocityFactor: '',
  };
}
