/**
 * RF Unit Converter — Vrms²/Z power for resistive (or real-Z) loads.
 */

export const MODEL_NOTE =
  'P = Vrms² / Z for a real resistance (or the real part of Z when that is what you enter). Sinusoidal peak/p-p ↔ RMS conversions use √2. Logarithmic dBm/dBW are undefined at zero watts.';

export const DISCLAIMER =
  'Educational resistive RF converter. Complex |Z| alone is not always the correct divisor for real power—use Re(Z) or a power-factor model for reactive loads.';

export const GUIDANCE_NOTE =
  'Enter impedance and voltage (RMS / peak / peak-to-peak). Defaults: 50 Ω · 1 V RMS → 20 mW · ≈13.01 dBm.';

export type ImpedanceUnit = 'ohm' | 'mohm' | 'kohm' | 'Mohm';

export type VoltageUnit =
  | 'V_rms'
  | 'mV_rms'
  | 'uV_rms'
  | 'V_peak'
  | 'mV_peak'
  | 'uV_peak'
  | 'V_pp'
  | 'mV_pp'
  | 'uV_pp';

export type PowerUnit =
  | 'W'
  | 'mW'
  | 'uW'
  | 'nW'
  | 'kW'
  | 'dBm'
  | 'dBW';

export type CurrentUnit = 'A' | 'mA' | 'uA';

export const IMPEDANCE_UNITS: readonly {
  value: ImpedanceUnit;
  label: string;
}[] = [
  { value: 'ohm', label: 'Ω' },
  { value: 'mohm', label: 'mΩ' },
  { value: 'kohm', label: 'kΩ' },
  { value: 'Mohm', label: 'MΩ' },
];

export const VOLTAGE_UNITS: readonly {
  value: VoltageUnit;
  label: string;
}[] = [
  { value: 'V_rms', label: 'V (RMS)' },
  { value: 'mV_rms', label: 'mV (RMS)' },
  { value: 'uV_rms', label: 'µV (RMS)' },
  { value: 'V_peak', label: 'V (peak)' },
  { value: 'mV_peak', label: 'mV (peak)' },
  { value: 'uV_peak', label: 'µV (peak)' },
  { value: 'V_pp', label: 'V (peak-to-peak)' },
  { value: 'mV_pp', label: 'mV (peak-to-peak)' },
  { value: 'uV_pp', label: 'µV (peak-to-peak)' },
];

export const POWER_UNITS: readonly { value: PowerUnit; label: string }[] = [
  { value: 'W', label: 'W' },
  { value: 'mW', label: 'mW' },
  { value: 'uW', label: 'µW' },
  { value: 'nW', label: 'nW' },
  { value: 'kW', label: 'kW' },
  { value: 'dBm', label: 'dBm' },
  { value: 'dBW', label: 'dBW' },
];

export const CURRENT_UNITS: readonly {
  value: CurrentUnit;
  label: string;
}[] = [
  { value: 'A', label: 'A' },
  { value: 'mA', label: 'mA' },
  { value: 'uA', label: 'µA' },
];

export interface RfUnitInput {
  impedance: string;
  impedanceUnit: ImpedanceUnit;
  voltage: string;
  voltageUnit: VoltageUnit;
  powerDisplayUnit: PowerUnit;
  showCurrent: boolean;
  currentDisplayUnit: CurrentUnit;
}

export interface RfUnitResult {
  zOhm: number;
  vRms: number;
  vPeak: number;
  vPp: number;
  powerW: number;
  currentA: number;
  dbm: number | null;
  dbw: number | null;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type RfFieldErrors = {
  form?: string;
  impedance?: string;
  voltage?: string;
};

export function createEmptyInput(): RfUnitInput {
  return {
    impedance: '50',
    impedanceUnit: 'ohm',
    voltage: '1',
    voltageUnit: 'V_rms',
    powerDisplayUnit: 'mW',
    showCurrent: false,
    currentDisplayUnit: 'mA',
  };
}

export function createBlankInput(): RfUnitInput {
  return {
    ...createEmptyInput(),
    impedance: '',
    voltage: '',
  };
}
