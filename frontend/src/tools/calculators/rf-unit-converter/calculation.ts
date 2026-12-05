/**
 * RF unit converter — pure resistive P = Vrms²/Z engine.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type PowerUnit,
  type RfUnitInput,
  type RfUnitResult,
} from './types';
import {
  currentFromAmps,
  impedanceToOhms,
  rmsToPeak,
  rmsToPeakToPeak,
  voltageToRms,
  wattsToDisplay,
} from './units';

function trimNum(n: number, digits = 6): string {
  if (!Number.isFinite(n)) return '—';
  return String(parseFloat(n.toPrecision(digits)));
}

export function calculateRFPower(vRms: number, zOhm: number): number {
  if (!(zOhm > 0)) throw new Error('Impedance must be greater than zero.');
  if (!(vRms >= 0)) throw new Error('Voltage must be nonnegative.');
  return (vRms * vRms) / zOhm;
}

export function calculateRFCurrent(vRms: number, zOhm: number): number {
  if (!(zOhm > 0)) throw new Error('Impedance must be greater than zero.');
  return vRms / zOhm;
}

export function convertWattsToDBm(watts: number): number | null {
  if (!(watts > 0)) return null;
  return 10 * Math.log10(watts * 1000);
}

export function convertWattsToDBW(watts: number): number | null {
  if (!(watts > 0)) return null;
  return 10 * Math.log10(watts);
}

export function convertDBmToWatts(dbm: number): number {
  return Math.pow(10, dbm / 10) / 1000;
}

export function convertDBWToWatts(dbw: number): number {
  return Math.pow(10, dbw / 10);
}

export function convertRfUnit(
  input: RfUnitInput
): RfUnitResult | { error: string } {
  const zOhm = impedanceToOhms(Number(input.impedance), input.impedanceUnit);
  const vRms = voltageToRms(Number(input.voltage), input.voltageUnit);

  if (!(zOhm > 0) || !Number.isFinite(zOhm)) {
    return { error: 'Impedance must be greater than zero.' };
  }
  if (!(vRms >= 0) || !Number.isFinite(vRms)) {
    return { error: 'Voltage must be a nonnegative finite number.' };
  }

  let powerW: number;
  let currentA: number;
  try {
    powerW = calculateRFPower(vRms, zOhm);
    currentA = calculateRFCurrent(vRms, zOhm);
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : 'RF conversion failed.',
    };
  }

  const dbm = convertWattsToDBm(powerW);
  const dbw = convertWattsToDBW(powerW);
  const vPeak = rmsToPeak(vRms);
  const vPp = rmsToPeakToPeak(vRms);

  return {
    zOhm,
    vRms,
    vPeak,
    vPp,
    powerW,
    currentA,
    dbm,
    dbw,
    summaryText: [
      'RF Unit Converter',
      `Z: ${trimNum(zOhm)} Ω`,
      `Vrms: ${trimNum(vRms)} V · Vpeak: ${trimNum(vPeak)} V · Vpp: ${trimNum(vPp)} V`,
      `P: ${trimNum(powerW)} W (${trimNum(powerW * 1000)} mW)`,
      dbm != null ? `dBm: ${trimNum(dbm)}` : 'dBm: −∞ (zero power)',
      dbw != null ? `dBW: ${trimNum(dbw)}` : 'dBW: −∞ (zero power)',
      `I: ${trimNum(currentA)} A`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: RfUnitResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}

export function formatPower(watts: number, unit: PowerUnit): string {
  const v = wattsToDisplay(watts, unit);
  if (v == null) return '−∞';
  const label =
    unit === 'uW' ? 'µW' : unit === 'nW' ? 'nW' : unit;
  return `${trimNum(v)} ${label}`;
}

export function formatCurrent(
  amps: number,
  unit: import('./types').CurrentUnit
): string {
  const v = currentFromAmps(amps, unit);
  const label = unit === 'uA' ? 'µA' : unit;
  return `${trimNum(v)} ${label}`;
}

export function formatOptional(n: number, unit: string): string {
  if (!Number.isFinite(n)) return '—';
  return `${trimNum(n)} ${unit}`;
}
