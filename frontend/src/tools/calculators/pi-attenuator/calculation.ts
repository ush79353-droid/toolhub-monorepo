/**
 * Pi attenuator — pure resistive π-pad engine (no React / HTTP / Mongo).
 *
 * Topology (input → output): shunt R1 to ground, series R2, shunt R3 to ground.
 *
 * Equal Z₀ (symmetrical):
 *   K = 10^(A_dB/20)
 *   R1 = R3 = Z₀ (K+1)/(K−1)
 *   R2 = Z₀ (K²−1)/(2K)
 *
 * Unequal ZS, ZL (standard π-pad; reduces to equal when ZS=ZL):
 *   K = 10^(A_dB/20)
 *   R1 = ZS (K²−1) / (K² + 1 − 2 K √(ZS/ZL))
 *   R3 = ZL (K²−1) / (K² + 1 − 2 K √(ZL/ZS))
 *   R2 = √(ZS·ZL) (K²−1) / (2K)
 *
 * ABCD cascade: shunt(R1) · series(R2) · shunt(R3).
 * Zin = (A ZL + B)/(C ZL + D); Zout = (D ZS + B)/(C ZS + A).
 * Loaded transfer Vout/Vs = ZL / (A ZL + B + ZS (C ZL + D)).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type CircuitMode,
  type PiAttenuatorInput,
  type PiAttenuatorResult,
  type ResistanceUnit,
} from './types';
import { resistanceToDisplay, toOhms } from './units';

const MATCH_TOL = 1e-6;
const ATT_TOL_DB = 0.05;

export interface Abcd {
  A: number;
  B: number;
  C: number;
  D: number;
}

function trimNum(n: number, digits = 6): string {
  if (!Number.isFinite(n)) return '—';
  return String(parseFloat(n.toPrecision(digits)));
}

export function calculateAttenuationRatio(attenuationDb: number): number {
  return Math.pow(10, attenuationDb / 20);
}

export function calculatePowerRatio(attenuationDb: number): number {
  return Math.pow(10, attenuationDb / 10);
}

export function multiplyAbcd(left: Abcd, right: Abcd): Abcd {
  return {
    A: left.A * right.A + left.B * right.C,
    B: left.A * right.B + left.B * right.D,
    C: left.C * right.A + left.D * right.C,
    D: left.C * right.B + left.D * right.D,
  };
}

export function seriesAbcd(r: number): Abcd {
  return { A: 1, B: r, C: 0, D: 1 };
}

export function shuntAbcd(r: number): Abcd {
  return { A: 1, B: 0, C: 1 / r, D: 1 };
}

/** ABCD of Pi: shunt R1 → series R2 → shunt R3. */
export function calculatePiABCDParameters(
  r1: number,
  r2: number,
  r3: number
): Abcd {
  return multiplyAbcd(
    multiplyAbcd(shuntAbcd(r1), seriesAbcd(r2)),
    shuntAbcd(r3)
  );
}

export function calculateInputImpedance(abcd: Abcd, zl: number): number {
  return (abcd.A * zl + abcd.B) / (abcd.C * zl + abcd.D);
}

export function calculateOutputImpedance(abcd: Abcd, zs: number): number {
  return (abcd.D * zs + abcd.B) / (abcd.C * zs + abcd.A);
}

/**
 * Loaded voltage transfer Vout/Vs for Thevenin Vs with series ZS driving
 * the two-port loaded by ZL.
 */
export function calculateVoltageTransfer(
  abcd: Abcd,
  zs: number,
  zl: number
): number {
  const denom =
    abcd.A * zl + abcd.B + zs * (abcd.C * zl + abcd.D);
  return zl / denom;
}

/**
 * Available-power insertion loss (dB) for Thevenin Vs with series ZS into a
 * pad loaded by ZL:
 *   P_avs = |Vs|² / (4 ZS),  P_load = |Vout|² / ZL
 *   IL = −10·log10(P_load / P_avs) = −10·log10(4 (ZS/ZL) |Vout/Vs|²)
 * For matched equal-Z pads this equals design A_dB (= 20·log10 K).
 */
export function calculateInsertionLossDb(
  abcd: Abcd,
  zs: number,
  zl: number
): number {
  const voutOverVs = Math.abs(calculateVoltageTransfer(abcd, zs, zl));
  if (!(voutOverVs > 0)) {
    throw new Error('Invalid voltage transfer for insertion loss.');
  }
  const powerRatioDelivered = (4 * zs * voutOverVs * voutOverVs) / zl;
  if (!(powerRatioDelivered > 0)) {
    throw new Error('Invalid delivered power ratio.');
  }
  return -10 * Math.log10(powerRatioDelivered);
}

export function calculateEqualImpedancePi(
  z0: number,
  attenuationDb: number
): { r1: number; r2: number; r3: number; k: number } {
  if (!(z0 > 0)) throw new Error('Z₀ must be greater than zero.');
  if (!(attenuationDb > 0)) {
    throw new Error('Attenuation must be greater than zero.');
  }
  const k = calculateAttenuationRatio(attenuationDb);
  if (!(k > 1)) throw new Error('Attenuation ratio K must be > 1.');
  const r1 = (z0 * (k + 1)) / (k - 1);
  const r3 = r1;
  const r2 = (z0 * (k * k - 1)) / (2 * k);
  return { r1, r2, r3, k };
}

/**
 * Unequal π-pad synthesis (ZS ≠ ZL allowed). Same algebra as equal when
 * ZS = ZL = Z₀. Convention: K = 10^(A_dB/20) voltage attenuation factor;
 * design targets Zin≈ZS and Zout≈ZL with insertion attenuation ≈ A_dB.
 */
export function calculateUnequalImpedancePi(
  zs: number,
  zl: number,
  attenuationDb: number
): { r1: number; r2: number; r3: number; k: number } {
  if (!(zs > 0) || !(zl > 0)) {
    throw new Error('Source and load impedances must be greater than zero.');
  }
  if (!(attenuationDb > 0)) {
    throw new Error('Attenuation must be greater than zero.');
  }
  const k = calculateAttenuationRatio(attenuationDb);
  if (!(k > 1)) throw new Error('Attenuation ratio K must be > 1.');

  const sqrtRatio = Math.sqrt(zs / zl);
  const sqrtInv = Math.sqrt(zl / zs);
  const denom1 = k * k + 1 - 2 * k * sqrtRatio;
  const denom3 = k * k + 1 - 2 * k * sqrtInv;
  if (!(denom1 > 0) || !(denom3 > 0)) {
    throw new Error(
      'Attenuation too low for this ZS/ZL ratio — resistors would not be positive.'
    );
  }

  const r1 = (zs * (k * k - 1)) / denom1;
  const r3 = (zl * (k * k - 1)) / denom3;
  const r2 = (Math.sqrt(zs * zl) * (k * k - 1)) / (2 * k);

  if (!(r1 > 0) || !(r2 > 0) || !(r3 > 0)) {
    throw new Error('Unequal Pi synthesis produced non-positive resistors.');
  }
  if (
    !Number.isFinite(r1) ||
    !Number.isFinite(r2) ||
    !Number.isFinite(r3)
  ) {
    throw new Error('Unequal Pi synthesis produced non-finite resistors.');
  }

  return { r1, r2, r3, k };
}

export function calculatePiResistors(
  mode: CircuitMode,
  zs: number,
  zl: number,
  attenuationDb: number
): { r1: number; r2: number; r3: number; k: number } {
  if (mode === 'equal') {
    return calculateEqualImpedancePi(zs, attenuationDb);
  }
  return calculateUnequalImpedancePi(zs, zl, attenuationDb);
}

export function convertPiAttenuator(
  input: PiAttenuatorInput
): PiAttenuatorResult | { error: string } {
  const attenuationDb = Number(input.attenuationDb);
  if (!(attenuationDb > 0) || !Number.isFinite(attenuationDb)) {
    return { error: 'Attenuation must be a positive finite number (dB).' };
  }

  let zsOhm: number;
  let zlOhm: number;
  if (input.mode === 'equal') {
    zsOhm = toOhms(Number(input.z0), input.z0Unit);
    zlOhm = zsOhm;
    if (!(zsOhm > 0)) {
      return { error: 'Characteristic impedance must be greater than zero.' };
    }
  } else {
    zsOhm = toOhms(Number(input.sourceZ), input.sourceUnit);
    zlOhm = toOhms(Number(input.loadZ), input.loadUnit);
    if (!(zsOhm > 0) || !(zlOhm > 0)) {
      return { error: 'Source and load impedances must be greater than zero.' };
    }
  }

  let r1: number;
  let r2: number;
  let r3: number;
  let k: number;
  try {
    const pad = calculatePiResistors(
      input.mode,
      zsOhm,
      zlOhm,
      attenuationDb
    );
    r1 = pad.r1;
    r2 = pad.r2;
    r3 = pad.r3;
    k = pad.k;
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : 'Pi attenuator calculation failed.',
    };
  }

  const abcd = calculatePiABCDParameters(r1, r2, r3);
  const zinOhm = calculateInputImpedance(abcd, zlOhm);
  const zoutOhm = calculateOutputImpedance(abcd, zsOhm);
  const voltageTransfer = calculateVoltageTransfer(abcd, zsOhm, zlOhm);
  let insertionLossDb: number;
  try {
    insertionLossDb = calculateInsertionLossDb(abcd, zsOhm, zlOhm);
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : 'Insertion loss verification failed.',
    };
  }

  const inputMatchOk =
    Math.abs(zinOhm - zsOhm) / zsOhm <= MATCH_TOL;
  const outputMatchOk =
    Math.abs(zoutOhm - zlOhm) / zlOhm <= MATCH_TOL;

  if (!inputMatchOk || !outputMatchOk) {
    return {
      error:
        'Network failed impedance match verification (Zin≠ZS or Zout≠ZL).',
    };
  }
  if (Math.abs(insertionLossDb - attenuationDb) > ATT_TOL_DB) {
    return {
      error: `ABCD insertion loss ${trimNum(insertionLossDb)} dB does not match requested ${trimNum(attenuationDb)} dB.`,
    };
  }

  const powerRatio = calculatePowerRatio(attenuationDb);
  const modeLabel = input.mode === 'equal' ? 'Equal impedance' : 'Unequal impedance';

  return {
    mode: input.mode,
    attenuationDb,
    voltageRatioK: k,
    powerRatio,
    zsOhm,
    zlOhm,
    r1Ohm: r1,
    r2Ohm: r2,
    r3Ohm: r3,
    zinOhm,
    zoutOhm,
    voltageTransfer,
    insertionLossDb,
    inputMatchOk,
    outputMatchOk,
    abcd,
    summaryText: [
      'Pi Attenuator Calculator',
      `Mode: ${modeLabel}`,
      `Attenuation: ${trimNum(attenuationDb)} dB`,
      `ZS: ${trimNum(zsOhm)} Ω · ZL: ${trimNum(zlOhm)} Ω`,
      `R1 (input shunt): ${trimNum(r1)} Ω`,
      `R2 (series): ${trimNum(r2)} Ω`,
      `R3 (output shunt): ${trimNum(r3)} Ω`,
      `K (voltage): ${trimNum(k)} · Power ratio: ${trimNum(powerRatio)}`,
      `IL (ABCD): ${trimNum(insertionLossDb)} dB`,
      `Zin: ${trimNum(zinOhm)} Ω · Zout: ${trimNum(zoutOhm)} Ω`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PiAttenuatorResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}

export function formatResistance(
  ohms: number,
  unit: ResistanceUnit
): string {
  const v = resistanceToDisplay(ohms, unit);
  const label = unit === 'ohm' ? 'Ω' : unit === 'kohm' ? 'kΩ' : 'MΩ';
  return `${trimNum(v)} ${label}`;
}

export function formatOptional(n: number, unit: string): string {
  if (!Number.isFinite(n)) return '—';
  return `${trimNum(n)} ${unit}`;
}
