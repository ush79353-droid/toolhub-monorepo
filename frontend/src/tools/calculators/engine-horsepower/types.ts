/**
 * Engine Horsepower Calculator — ET and trap-speed quarter-mile estimates.
 * ET:   HP = W / (ET / 5.825)^3
 * Trap: HP = W × (V / 234)^3
 */

export type WeightUnit = 'lb' | 'kg' | 't' | 'st';
export type TimeUnit = 's' | 'ms' | 'min';
export type SpeedUnit = 'mph' | 'kmh' | 'ms' | 'fts';

export interface EtInput {
  weight: string;
  weightUnit: WeightUnit;
  et: string;
  timeUnit: TimeUnit;
}

export interface TrapInput {
  weight: string;
  weightUnit: WeightUnit;
  speed: string;
  speedUnit: SpeedUnit;
}

export interface EtResult {
  weightLb: number;
  etSeconds: number;
  horsepower: number;
  weightInput: number;
  weightUnit: WeightUnit;
  etInput: number;
  timeUnit: TimeUnit;
  formulaUsed: string;
  breakdown: string;
  summaryText: string;
}

export interface TrapResult {
  weightLb: number;
  speedMph: number;
  horsepower: number;
  weightInput: number;
  weightUnit: WeightUnit;
  speedInput: number;
  speedUnit: SpeedUnit;
  formulaUsed: string;
  breakdown: string;
  summaryText: string;
}

export interface EtFieldErrors {
  form?: string;
  weight?: string;
  et?: string;
}

export interface TrapFieldErrors {
  form?: string;
  weight?: string;
  speed?: string;
}

export const ET_CONSTANT = 5.825;
export const TRAP_CONSTANT = 234;

export const MODEL_NOTE =
  'Estimates only. Results vary with traction, aero, drivetrain losses, and measurement accuracy. Not a dynamometer reading.';

export const DISCLAIMER =
  'Educational quarter-mile horsepower estimates. Always test only on legal tracks with proper safety equipment.';

export const GUIDANCE_NOTE =
  'Estimate engine horsepower from vehicle weight plus quarter-mile elapsed time or trap speed. Include driver and cargo in weight. Apply max effort start to finish for peak estimates.';

export function createDefaultEtInput(): EtInput {
  return {
    weight: '5000',
    weightUnit: 'lb',
    et: '20',
    timeUnit: 's',
  };
}

export function createBlankEtInput(): EtInput {
  return {
    weight: '',
    weightUnit: 'lb',
    et: '',
    timeUnit: 's',
  };
}

export function createDefaultTrapInput(): TrapInput {
  return {
    weight: '5000',
    weightUnit: 'lb',
    speed: '70',
    speedUnit: 'mph',
  };
}

export function createBlankTrapInput(): TrapInput {
  return {
    weight: '',
    weightUnit: 'lb',
    speed: '',
    speedUnit: 'mph',
  };
}

export const WEIGHT_UNIT_LABEL: Record<WeightUnit, string> = {
  lb: 'pound (lb)',
  kg: 'kilogram (kg)',
  t: 'metric tonne (t)',
  st: 'stone (st)',
};

export const WEIGHT_UNIT_SHORT: Record<WeightUnit, string> = {
  lb: 'lb',
  kg: 'kg',
  t: 't',
  st: 'st',
};

export const TIME_UNIT_LABEL: Record<TimeUnit, string> = {
  s: 'second',
  ms: 'millisecond',
  min: 'minute',
};

export const TIME_UNIT_SHORT: Record<TimeUnit, string> = {
  s: 's',
  ms: 'ms',
  min: 'min',
};

export const SPEED_UNIT_LABEL: Record<SpeedUnit, string> = {
  mph: 'miles per hour (mph)',
  kmh: 'kilometers per hour (km/h)',
  ms: 'meters per second (m/s)',
  fts: 'feet per second (ft/s)',
};

export const SPEED_UNIT_SHORT: Record<SpeedUnit, string> = {
  mph: 'mph',
  kmh: 'km/h',
  ms: 'm/s',
  fts: 'ft/s',
};
