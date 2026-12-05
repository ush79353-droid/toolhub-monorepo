/**
 * Op-Amp Gain Calculator — inverting / non-inverting closed-loop voltage gain.
 */

export const MODEL_NOTE =
  'Ideal closed-loop gain from resistor ratios only. Ignores finite open-loop gain, bandwidth, offset, and loading. Negative inverting gain means 180° phase inversion.';

export const DISCLAIMER =
  'Educational DC ideal-op-amp model. Real devices have limited supply headroom, slew rate, and input bias. Verify with the manufacturer datasheet before building.';

export const GUIDANCE_NOTE =
  'Select inverting or non-inverting, enter Rin and Rf with units, and read Av live. Defaults: inverting · Rin 1 kΩ · Rf 10 kΩ.';

export type OpAmpType = 'inverting' | 'non-inverting';

export type ResistanceUnit = 'ohm' | 'kohm' | 'mohm';

export const RES_UNITS: readonly { value: ResistanceUnit; label: string }[] = [
  { value: 'ohm', label: 'Ω' },
  { value: 'kohm', label: 'kΩ' },
  { value: 'mohm', label: 'MΩ' },
];

export interface OpAmpGainInput {
  type: OpAmpType;
  rin: string;
  rinUnit: ResistanceUnit;
  rf: string;
  rfUnit: ResistanceUnit;
}

export interface OpAmpGainResult {
  type: OpAmpType;
  rinOhm: number;
  rfOhm: number;
  gain: number;
  formula: string;
  substitution: string;
  phaseNote: string;
  primaryLabel: string;
  primaryValue: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type OaFieldErrors = {
  form?: string;
  rin?: string;
  rf?: string;
};

export function createEmptyInput(): OpAmpGainInput {
  return {
    type: 'inverting',
    rin: '1',
    rinUnit: 'kohm',
    rf: '10',
    rfUnit: 'kohm',
  };
}

export function createBlankInput(): OpAmpGainInput {
  return {
    type: 'inverting',
    rin: '',
    rinUnit: 'kohm',
    rf: '',
    rfUnit: 'kohm',
  };
}
