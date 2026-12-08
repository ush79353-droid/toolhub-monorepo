/**
 * Ohm's Law — SI conversions and six two-variable solve combinations.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  RESISTANCE_UNIT_SHORT,
  type CurrentUnit,
  type OhmsLawInput,
  type OhmsLawResult,
  type OhmsLawSi,
  type OhmsPair,
  type OhmsVariable,
  type PowerUnit,
  type ResistanceUnit,
  type VoltageUnit,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const VOLTAGE_TO_V: Record<VoltageUnit, number> = {
  V: 1,
  mV: 1e-3,
  kV: 1e3,
};

const CURRENT_TO_A: Record<CurrentUnit, number> = {
  A: 1,
  mA: 1e-3,
  uA: 1e-6,
  kA: 1e3,
};

const RESISTANCE_TO_OHM: Record<ResistanceUnit, number> = {
  ohm: 1,
  mohm: 1e-3,
  kohm: 1e3,
  Mohm: 1e6,
};

const POWER_TO_W: Record<PowerUnit, number> = {
  W: 1,
  mW: 1e-3,
  kW: 1e3,
  MW: 1e6,
};

export function convertVoltageToBase(
  value: number,
  unit: VoltageUnit,
): number {
  return value * VOLTAGE_TO_V[unit];
}

export function convertCurrentToBase(
  value: number,
  unit: CurrentUnit,
): number {
  return value * CURRENT_TO_A[unit];
}

export function convertResistanceToBase(
  value: number,
  unit: ResistanceUnit,
): number {
  return value * RESISTANCE_TO_OHM[unit];
}

export function convertPowerToBase(value: number, unit: PowerUnit): number {
  return value * POWER_TO_W[unit];
}

export function convertFromBase(
  value: number,
  kind: 'V' | 'I' | 'R' | 'P',
  unit: VoltageUnit | CurrentUnit | ResistanceUnit | PowerUnit,
): number {
  if (kind === 'V') return value / VOLTAGE_TO_V[unit as VoltageUnit];
  if (kind === 'I') return value / CURRENT_TO_A[unit as CurrentUnit];
  if (kind === 'R') return value / RESISTANCE_TO_OHM[unit as ResistanceUnit];
  return value / POWER_TO_W[unit as PowerUnit];
}

export function formatElectricalValue(value: number, digits = 6): string {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0)) return '0';
  const abs = Math.abs(value);
  if (abs !== 0 && (abs < 1e-4 || abs >= 1e7)) {
    return value.toExponential(4);
  }
  const rounded = Number(value.toPrecision(digits));
  return String(rounded);
}

function assertFinite(n: number, label: string): number {
  if (!Number.isFinite(n)) {
    throw new Error(`${label} is not a finite value.`);
  }
  return n;
}

function assertPositive(n: number, label: string): number {
  if (!(n > 0)) {
    throw new Error(`${label} must be greater than zero.`);
  }
  return n;
}

function assertNonNegative(n: number, label: string): number {
  if (!(n >= 0)) {
    throw new Error(`${label} cannot be negative.`);
  }
  return n;
}

export interface KnownFlags {
  V: boolean;
  I: boolean;
  R: boolean;
  P: boolean;
}

export function detectOhmsPair(
  filled: KnownFlags,
):
  | { ok: true; pair: OhmsPair; known: OhmsVariable[]; calculated: OhmsVariable[] }
  | { ok: false; error: string } {
  const known = (['V', 'I', 'R', 'P'] as const).filter((k) => filled[k]);
  if (known.length < 2) {
    return { ok: false, error: 'Please enter exactly two known values.' };
  }
  if (known.length > 2) {
    return {
      ok: false,
      error:
        'Please enter exactly two known values. Clear extra fields before calculating.',
    };
  }
  const key = known.slice().sort().join('') as string;
  const map: Record<string, OhmsPair> = {
    IV: 'VI',
    RV: 'VR',
    IR: 'IR',
    PV: 'VP',
    IP: 'IP',
    PR: 'RP',
  };
  const pair = map[key];
  if (!pair) {
    return { ok: false, error: 'Please enter exactly two known values.' };
  }
  const calculated = (['V', 'I', 'R', 'P'] as const).filter(
    (k) => !filled[k],
  );
  return { ok: true, pair, known: [...known], calculated: [...calculated] };
}

export function calculateOhmsLawFromSi(
  pair: OhmsPair,
  partial: Partial<OhmsLawSi>,
): OhmsLawSi {
  let voltageV = partial.voltageV;
  let currentA = partial.currentA;
  let resistanceOhm = partial.resistanceOhm;
  let powerW = partial.powerW;

  switch (pair) {
    case 'VI': {
      const V = assertNonNegative(assertFinite(voltageV!, 'Voltage'), 'Voltage');
      const I = assertNonNegative(assertFinite(currentA!, 'Current'), 'Current');
      if (I === 0 && V !== 0) {
        throw new Error(
          'These values cannot produce a valid passive resistive circuit solution.',
        );
      }
      if (I === 0 && V === 0) {
        throw new Error(
          'Voltage and current cannot both be zero for a finite resistance.',
        );
      }
      resistanceOhm = assertFinite(V / I, 'Resistance');
      powerW = assertFinite(V * I, 'Power');
      voltageV = V;
      currentA = I;
      break;
    }
    case 'VR': {
      const V = assertNonNegative(assertFinite(voltageV!, 'Voltage'), 'Voltage');
      const R = assertPositive(
        assertFinite(resistanceOhm!, 'Resistance'),
        'Resistance',
      );
      currentA = assertFinite(V / R, 'Current');
      powerW = assertFinite((V * V) / R, 'Power');
      voltageV = V;
      resistanceOhm = R;
      break;
    }
    case 'IR': {
      const I = assertNonNegative(assertFinite(currentA!, 'Current'), 'Current');
      const R = assertPositive(
        assertFinite(resistanceOhm!, 'Resistance'),
        'Resistance',
      );
      voltageV = assertFinite(I * R, 'Voltage');
      powerW = assertFinite(I * I * R, 'Power');
      currentA = I;
      resistanceOhm = R;
      break;
    }
    case 'VP': {
      const V = assertPositive(assertFinite(voltageV!, 'Voltage'), 'Voltage');
      const P = assertNonNegative(assertFinite(powerW!, 'Power'), 'Power');
      currentA = assertFinite(P / V, 'Current');
      if (P === 0) {
        resistanceOhm = Number.POSITIVE_INFINITY;
        throw new Error(
          'These values cannot produce a valid passive resistive circuit solution.',
        );
      }
      resistanceOhm = assertFinite((V * V) / P, 'Resistance');
      if (!(resistanceOhm > 0)) {
        throw new Error('Resistance must be greater than zero.');
      }
      voltageV = V;
      powerW = P;
      break;
    }
    case 'IP': {
      const I = assertPositive(assertFinite(currentA!, 'Current'), 'Current');
      const P = assertNonNegative(assertFinite(powerW!, 'Power'), 'Power');
      voltageV = assertFinite(P / I, 'Voltage');
      if (P === 0) {
        throw new Error(
          'These values cannot produce a valid passive resistive circuit solution.',
        );
      }
      resistanceOhm = assertFinite(P / (I * I), 'Resistance');
      if (!(resistanceOhm > 0)) {
        throw new Error('Resistance must be greater than zero.');
      }
      currentA = I;
      powerW = P;
      break;
    }
    case 'RP': {
      const R = assertPositive(
        assertFinite(resistanceOhm!, 'Resistance'),
        'Resistance',
      );
      const P = assertNonNegative(assertFinite(powerW!, 'Power'), 'Power');
      if (P === 0) {
        currentA = 0;
        voltageV = 0;
      } else {
        currentA = assertFinite(Math.sqrt(P / R), 'Current');
        voltageV = assertFinite(Math.sqrt(P * R), 'Voltage');
      }
      resistanceOhm = R;
      powerW = P;
      break;
    }
    default: {
      const _exhaustive: never = pair;
      throw new Error(`Unsupported pair: ${_exhaustive}`);
    }
  }

  return {
    voltageV: assertFinite(voltageV!, 'Voltage'),
    currentA: assertFinite(currentA!, 'Current'),
    resistanceOhm: assertFinite(resistanceOhm!, 'Resistance'),
    powerW: assertFinite(powerW!, 'Power'),
  };
}

const PAIR_FORMULA: Record<OhmsPair, string> = {
  VI: 'R = V / I · P = V × I',
  VR: 'I = V / R · P = V² / R',
  IR: 'V = I × R · P = I² × R',
  VP: 'I = P / V · R = V² / P',
  IP: 'V = P / I · R = P / I²',
  RP: 'I = √(P / R) · V = √(P × R)',
};

export function calculateOhmsLaw(args: {
  pair: OhmsPair;
  known: readonly OhmsVariable[];
  calculated: readonly OhmsVariable[];
  voltage?: number;
  voltageUnit: VoltageUnit;
  current?: number;
  currentUnit: CurrentUnit;
  resistance?: number;
  resistanceUnit: ResistanceUnit;
  power?: number;
  powerUnit: PowerUnit;
}): OhmsLawResult {
  const partial: Partial<OhmsLawSi> = {};
  if (args.voltage != null) {
    partial.voltageV = convertVoltageToBase(args.voltage, args.voltageUnit);
  }
  if (args.current != null) {
    partial.currentA = convertCurrentToBase(args.current, args.currentUnit);
  }
  if (args.resistance != null) {
    partial.resistanceOhm = convertResistanceToBase(
      args.resistance,
      args.resistanceUnit,
    );
  }
  if (args.power != null) {
    partial.powerW = convertPowerToBase(args.power, args.powerUnit);
  }

  const si = calculateOhmsLawFromSi(args.pair, partial);
  const display = {
    voltage: convertFromBase(si.voltageV, 'V', args.voltageUnit),
    current: convertFromBase(si.currentA, 'I', args.currentUnit),
    resistance: convertFromBase(si.resistanceOhm, 'R', args.resistanceUnit),
    power: convertFromBase(si.powerW, 'P', args.powerUnit),
  };

  const rUnit = RESISTANCE_UNIT_SHORT[args.resistanceUnit];
  const breakdown = [
    `V = ${formatElectricalValue(display.voltage)} ${args.voltageUnit}`,
    `I = ${formatElectricalValue(display.current)} ${args.currentUnit}`,
    `R = ${formatElectricalValue(display.resistance)} ${rUnit}`,
    `P = ${formatElectricalValue(display.power)} ${args.powerUnit}`,
  ].join('\n');

  const summaryText = `V ${formatElectricalValue(display.voltage)} ${args.voltageUnit} · I ${formatElectricalValue(display.current)} ${args.currentUnit} · R ${formatElectricalValue(display.resistance)} ${rUnit} · P ${formatElectricalValue(display.power)} ${args.powerUnit}`;

  return {
    pair: args.pair,
    known: args.known,
    calculated: args.calculated,
    si,
    display,
    voltageUnit: args.voltageUnit,
    currentUnit: args.currentUnit,
    resistanceUnit: args.resistanceUnit,
    powerUnit: args.powerUnit,
    formulaUsed: PAIR_FORMULA[args.pair],
    breakdown,
    summaryText,
  };
}

export function formatResultSummary(
  result: OhmsLawResult,
  pageUrl: string,
): string {
  return [
    "Ohm's Law Calculator",
    `Known: ${result.known.join(', ')}`,
    `Formula: ${result.formulaUsed}`,
    result.breakdown,
    pageUrl,
  ].join('\n');
}

/** Display helpers for unit-change denomination (no FX). */
export function rescaleVoltage(
  value: number,
  from: VoltageUnit,
  to: VoltageUnit,
): number {
  return convertFromBase(convertVoltageToBase(value, from), 'V', to);
}

export function rescaleCurrent(
  value: number,
  from: CurrentUnit,
  to: CurrentUnit,
): number {
  return convertFromBase(convertCurrentToBase(value, from), 'I', to);
}

export function rescaleResistance(
  value: number,
  from: ResistanceUnit,
  to: ResistanceUnit,
): number {
  return convertFromBase(convertResistanceToBase(value, from), 'R', to);
}

export function rescalePower(
  value: number,
  from: PowerUnit,
  to: PowerUnit,
): number {
  return convertFromBase(convertPowerToBase(value, from), 'P', to);
}

export function inputHasAnyValue(input: OhmsLawInput): boolean {
  return (
    input.voltage.trim() !== '' ||
    input.current.trim() !== '' ||
    input.resistance.trim() !== '' ||
    input.power.trim() !== ''
  );
}
