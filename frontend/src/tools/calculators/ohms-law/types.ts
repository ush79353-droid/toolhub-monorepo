/**
 * Ohm's Law Calculator — solve any two of V, I, R, P.
 */

export type VoltageUnit = 'V' | 'mV' | 'kV';
export type CurrentUnit = 'A' | 'mA' | 'uA' | 'kA';
export type ResistanceUnit = 'ohm' | 'mohm' | 'kohm' | 'Mohm';
export type PowerUnit = 'W' | 'mW' | 'kW' | 'MW';

export type OhmsVariable = 'V' | 'I' | 'R' | 'P';

export type OhmsPair =
  | 'VI'
  | 'VR'
  | 'IR'
  | 'VP'
  | 'IP'
  | 'RP';

export interface OhmsLawInput {
  voltage: string;
  voltageUnit: VoltageUnit;
  current: string;
  currentUnit: CurrentUnit;
  resistance: string;
  resistanceUnit: ResistanceUnit;
  power: string;
  powerUnit: PowerUnit;
}

export interface OhmsLawSi {
  voltageV: number;
  currentA: number;
  resistanceOhm: number;
  powerW: number;
}

export interface OhmsLawResult {
  pair: OhmsPair;
  known: readonly OhmsVariable[];
  calculated: readonly OhmsVariable[];
  si: OhmsLawSi;
  display: {
    voltage: number;
    current: number;
    resistance: number;
    power: number;
  };
  voltageUnit: VoltageUnit;
  currentUnit: CurrentUnit;
  resistanceUnit: ResistanceUnit;
  powerUnit: PowerUnit;
  formulaUsed: string;
  breakdown: string;
  summaryText: string;
}

export interface OhmsLawFieldErrors {
  form?: string;
  voltage?: string;
  current?: string;
  resistance?: string;
  power?: string;
}

export const MODEL_NOTE =
  'Enter exactly two known values (any pair of V, I, R, P). Calculations use SI base units (V, A, Ω, W), then convert back to your selected units.';

export const DISCLAIMER =
  'Educational DC resistive Ohm’s Law helper. Real circuits may include reactance, temperature effects, and non-ohmic devices.';

export const GUIDANCE_NOTE =
  'Provide any 2 values to get the other values in the Ohm’s Law equations: V = I × R and P = V × I.';

export const EMPTY_RESULT_MESSAGE =
  'Please enter exactly two known values.';

export function createDefaultInput(): OhmsLawInput {
  return {
    voltage: '110',
    voltageUnit: 'V',
    current: '0.2',
    currentUnit: 'A',
    resistance: '',
    resistanceUnit: 'ohm',
    power: '',
    powerUnit: 'W',
  };
}

export function createBlankInput(): OhmsLawInput {
  return {
    voltage: '',
    voltageUnit: 'V',
    current: '',
    currentUnit: 'A',
    resistance: '',
    resistanceUnit: 'ohm',
    power: '',
    powerUnit: 'W',
  };
}

export const VOLTAGE_UNIT_LABEL: Record<VoltageUnit, string> = {
  V: 'Volts (V)',
  mV: 'Millivolts (mV)',
  kV: 'Kilovolts (kV)',
};

export const CURRENT_UNIT_LABEL: Record<CurrentUnit, string> = {
  A: 'Amperes (A)',
  mA: 'Milliamperes (mA)',
  uA: 'Microamperes (µA)',
  kA: 'Kiloamperes (kA)',
};

export const RESISTANCE_UNIT_LABEL: Record<ResistanceUnit, string> = {
  ohm: 'Ohms (Ω)',
  mohm: 'Milliohms (mΩ)',
  kohm: 'Kilohms (kΩ)',
  Mohm: 'Megohms (MΩ)',
};

export const POWER_UNIT_LABEL: Record<PowerUnit, string> = {
  W: 'Watts (W)',
  mW: 'Milliwatts (mW)',
  kW: 'Kilowatts (kW)',
  MW: 'Megawatts (MW)',
};

export const RESISTANCE_UNIT_SHORT: Record<ResistanceUnit, string> = {
  ohm: 'Ω',
  mohm: 'mΩ',
  kohm: 'kΩ',
  Mohm: 'MΩ',
};
