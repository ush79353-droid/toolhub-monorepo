/**
 * LM317 Calculator — adjustable regulator resistor network.
 */

export const VREF_NOMINAL = 1.25;
/** Typical datasheet adjustment-pin current assumption (A). */
export const IADJ_NOMINAL = 50e-6;
/** Educational dropout headroom warning threshold (V). */
export const DROPOUT_WARN_V = 2;

export const MODEL_NOTE =
  'Full mode: Vout = Vref·(1+R2/R1) + Iadj·R2 with Vref=1.25 V and Iadj=50 µA (configurable). Ideal mode ignores Iadj. Headroom warnings are educational—check the device datasheet.';

export const DISCLAIMER =
  'Idealized DC model. Real LM317 parts have Vref/Iadj tolerances, thermal limits, minimum load, and absolute maximum ratings. Consult the manufacturer datasheet before building.';

export const GUIDANCE_NOTE =
  'Enter R1 (OUT→ADJ) and R2 (ADJ→GND), or solve for a target voltage. Defaults: 240 Ω · 1200 Ω · full equation including Iadj.';

export type ResistanceUnit = 'ohm' | 'kohm' | 'mohm';
export type CalcMode = 'vout' | 'r2' | 'r1';
export type EquationMode = 'full' | 'ideal';

export const RES_UNITS: readonly { value: ResistanceUnit; label: string }[] = [
  { value: 'ohm', label: 'Ω' },
  { value: 'kohm', label: 'kΩ' },
  { value: 'mohm', label: 'MΩ' },
];

export const CALC_MODES: readonly { value: CalcMode; label: string }[] = [
  { value: 'vout', label: 'Calculate output voltage' },
  { value: 'r2', label: 'Calculate required R2' },
  { value: 'r1', label: 'Calculate required R1' },
];

export interface Lm317Input {
  mode: CalcMode;
  equation: EquationMode;
  r1: string;
  r1Unit: ResistanceUnit;
  r2: string;
  r2Unit: ResistanceUnit;
  vTarget: string;
  vin: string;
  vref: string;
  iadjUa: string;
}

export interface Lm317Result {
  mode: CalcMode;
  equation: EquationMode;
  r1Ohm: number;
  r2Ohm: number;
  vref: number;
  iadjA: number;
  vout: number;
  voutIdeal: number;
  iadjContributionV: number;
  vin: number | null;
  headroomWarn: string | null;
  rangeWarn: string | null;
  primaryLabel: string;
  primaryValue: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type LmFieldErrors = {
  form?: string;
  r1?: string;
  r2?: string;
  vTarget?: string;
  vin?: string;
  vref?: string;
  iadjUa?: string;
};

export function createEmptyInput(): Lm317Input {
  return {
    mode: 'vout',
    equation: 'full',
    r1: '240',
    r1Unit: 'ohm',
    r2: '1200',
    r2Unit: 'ohm',
    vTarget: '7.56',
    vin: '',
    vref: '1.25',
    iadjUa: '50',
  };
}

export function createBlankInput(): Lm317Input {
  return {
    mode: 'vout',
    equation: 'full',
    r1: '',
    r1Unit: 'ohm',
    r2: '',
    r2Unit: 'ohm',
    vTarget: '',
    vin: '',
    vref: '1.25',
    iadjUa: '50',
  };
}
