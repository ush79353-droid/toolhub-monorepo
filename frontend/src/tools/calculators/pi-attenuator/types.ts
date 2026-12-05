/**
 * Pi Attenuator Calculator — equal / unequal resistive π-pad.
 */

export const MODEL_NOTE =
  'Resistive Pi pad: shunt R1 — series R2 — shunt R3. Equal mode uses the symmetrical Z₀ formulas. Unequal mode uses the standard ZS/ZL π-pad synthesis that reduces to the equal case when ZS=ZL. ABCD verification confirms Zin, Zout, and loaded voltage transfer.';

export const DISCLAIMER =
  'Educational DC / low-frequency resistive model. Real RF pads need parasitics, connector VSWR, and frequency response accounted for. Verify critical designs on the bench.';

export const GUIDANCE_NOTE =
  'Select equal or unequal impedance, enter attenuation (dB) and Z₀ or ZS/ZL. Defaults: equal · 20 dB · 50 Ω.';

export type CircuitMode = 'equal' | 'unequal';

export type ImpedanceUnit = 'ohm' | 'mohm' | 'kohm' | 'Mohm';
export type ResistanceUnit = 'ohm' | 'kohm' | 'Mohm';

export const IMPEDANCE_UNITS: readonly {
  value: ImpedanceUnit;
  label: string;
}[] = [
  { value: 'ohm', label: 'Ω' },
  { value: 'mohm', label: 'mΩ' },
  { value: 'kohm', label: 'kΩ' },
  { value: 'Mohm', label: 'MΩ' },
];

export const RESISTANCE_UNITS: readonly {
  value: ResistanceUnit;
  label: string;
}[] = [
  { value: 'ohm', label: 'Ω' },
  { value: 'kohm', label: 'kΩ' },
  { value: 'Mohm', label: 'MΩ' },
];

export interface PiAttenuatorInput {
  mode: CircuitMode;
  attenuationDb: string;
  /** Equal mode characteristic impedance. */
  z0: string;
  z0Unit: ImpedanceUnit;
  sourceZ: string;
  sourceUnit: ImpedanceUnit;
  loadZ: string;
  loadUnit: ImpedanceUnit;
  resistanceDisplayUnit: ResistanceUnit;
}

export interface PiAttenuatorResult {
  mode: CircuitMode;
  attenuationDb: number;
  voltageRatioK: number;
  powerRatio: number;
  zsOhm: number;
  zlOhm: number;
  r1Ohm: number;
  r2Ohm: number;
  r3Ohm: number;
  zinOhm: number;
  zoutOhm: number;
  /** Loaded |Vout/Vs| with generator Vs and series ZS into the pad. */
  voltageTransfer: number;
  /** Insertion attenuation from ABCD loaded transfer (dB). */
  insertionLossDb: number;
  inputMatchOk: boolean;
  outputMatchOk: boolean;
  abcd: { A: number; B: number; C: number; D: number };
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type PiaFieldErrors = {
  form?: string;
  attenuationDb?: string;
  z0?: string;
  sourceZ?: string;
  loadZ?: string;
};

export function createEmptyInput(): PiAttenuatorInput {
  return {
    mode: 'equal',
    attenuationDb: '20',
    z0: '50',
    z0Unit: 'ohm',
    sourceZ: '50',
    sourceUnit: 'ohm',
    loadZ: '75',
    loadUnit: 'ohm',
    resistanceDisplayUnit: 'ohm',
  };
}

export function createBlankInput(): PiAttenuatorInput {
  return {
    ...createEmptyInput(),
    attenuationDb: '',
    z0: '',
    sourceZ: '',
    loadZ: '',
  };
}
