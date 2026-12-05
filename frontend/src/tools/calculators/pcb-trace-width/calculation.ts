/**
 * PCB trace width — IPC-2221 required W from I, T, ΔT (pure engine).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type PcbTraceWidthInput,
  type PcbTraceWidthResult,
  type TraceLocation,
  type WidthUnit,
} from './types';
import {
  deltaToCelsius,
  lengthToMeters,
  millimetersToMils,
  thicknessToMillimeters,
  toAmperes,
  toCelsius,
  widthFromMil,
} from './units';

export const K_INTERNAL = 0.024;
export const K_EXTERNAL = 0.048;

function trimNum(n: number, digits = 6): string {
  if (!Number.isFinite(n)) return '—';
  return String(parseFloat(n.toPrecision(digits)));
}

export function ipc2221K(location: TraceLocation): number {
  return location === 'external' ? K_EXTERNAL : K_INTERNAL;
}

/**
 * IPC-2221 required area (mil²):
 * A = (I / (k × ΔT^0.44))^(1/0.725)
 */
export function calculatePCBTraceArea(
  location: TraceLocation,
  currentA: number,
  deltaTC: number
): number {
  if (!(currentA > 0)) throw new Error('Current must be greater than zero.');
  if (!(deltaTC > 0)) {
    throw new Error('Temperature rise must be greater than zero.');
  }
  const k = ipc2221K(location);
  const denom = k * Math.pow(deltaTC, 0.44);
  if (!(denom > 0)) throw new Error('Invalid IPC-2221 denominator.');
  return Math.pow(currentA / denom, 1 / 0.725);
}

/** Required width in mils: W = A / T (T in mils). */
export function calculatePCBTraceWidth(
  areaMil2: number,
  thicknessMil: number
): number {
  if (!(thicknessMil > 0)) {
    throw new Error('Copper thickness must be greater than zero.');
  }
  if (!(areaMil2 > 0)) throw new Error('Area must be greater than zero.');
  return areaMil2 / thicknessMil;
}

/**
 * Reverse: I = k × ΔT^0.44 × A^0.725 (A in mil²).
 */
export function calculatePCBMaximumCurrent(
  location: TraceLocation,
  deltaTC: number,
  areaMil2: number
): number {
  if (!(deltaTC > 0) || !(areaMil2 > 0)) {
    throw new Error('ΔT and area must be greater than zero.');
  }
  const k = ipc2221K(location);
  return k * Math.pow(deltaTC, 0.44) * Math.pow(areaMil2, 0.725);
}

/**
 * Reverse ΔT from I, A, location:
 * ΔT = (I / (k × A^0.725))^(1/0.44)
 */
export function calculateTemperatureRise(
  location: TraceLocation,
  currentA: number,
  areaMil2: number
): number {
  if (!(currentA > 0) || !(areaMil2 > 0)) {
    throw new Error('Current and area must be greater than zero.');
  }
  const k = ipc2221K(location);
  const denom = k * Math.pow(areaMil2, 0.725);
  return Math.pow(currentA / denom, 1 / 0.44);
}

export function calculateTraceOperatingTemperature(
  ambientC: number,
  deltaTC: number
): number {
  return ambientC + deltaTC;
}

export function calculateTemperatureCorrectedResistivity(
  rho0: number,
  alpha: number,
  operatingTempC: number,
  t0C: number
): number {
  return rho0 * (1 + alpha * (operatingTempC - t0C));
}

export function calculatePCBTraceResistance(
  rhoOhmM: number,
  lengthM: number,
  areaM2: number
): number {
  if (!(areaM2 > 0)) throw new Error('Area must be positive for resistance.');
  return (rhoOhmM * lengthM) / areaM2;
}

export function calculatePCBVoltageDrop(
  currentA: number,
  resistanceOhm: number
): number {
  return currentA * resistanceOhm;
}

export function calculatePCBPowerDissipation(
  currentA: number,
  resistanceOhm: number
): number {
  return currentA * currentA * resistanceOhm;
}

export function convertPcbTraceWidth(
  input: PcbTraceWidthInput
): PcbTraceWidthResult | { error: string } {
  const currentA = toAmperes(Number(input.current), input.currentUnit);
  const thicknessMm = thicknessToMillimeters(
    Number(input.thickness),
    input.thicknessUnit
  );
  const deltaTC = deltaToCelsius(Number(input.deltaT), input.deltaTUnit);
  const ambientC = toCelsius(Number(input.ambient), input.ambientUnit);
  const rho0 = Number(input.resistivity);
  const alpha = Number(input.alpha);
  const t0C = Number(input.t0);

  if (!(currentA > 0)) {
    return { error: 'Current must be greater than zero.' };
  }
  if (!(thicknessMm > 0)) {
    return { error: 'Copper thickness must be greater than zero.' };
  }
  if (!(deltaTC > 0) || !Number.isFinite(deltaTC)) {
    return { error: 'Temperature rise must be greater than zero.' };
  }
  if (!Number.isFinite(ambientC) || ambientC < -273.15) {
    return { error: 'Ambient temperature is invalid.' };
  }
  if (!(rho0 > 0) || !(alpha >= 0) || !Number.isFinite(t0C)) {
    return { error: 'Resistivity must be > 0; α ≥ 0; T₀ must be finite.' };
  }

  const thicknessMil = millimetersToMils(thicknessMm);
  let areaMil2: number;
  let widthMil: number;
  try {
    areaMil2 = calculatePCBTraceArea(input.location, currentA, deltaTC);
    widthMil = calculatePCBTraceWidth(areaMil2, thicknessMil);
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : 'IPC-2221 calculation failed.',
    };
  }

  const widthMm = milsToMm(widthMil);
  const areaMm2 = widthMm * thicknessMm;
  const verifiedCurrentA = calculatePCBMaximumCurrent(
    input.location,
    deltaTC,
    areaMil2
  );
  const operatingTempC = calculateTraceOperatingTemperature(ambientC, deltaTC);
  const k = ipc2221K(input.location);

  let resistanceOhm: number | null = null;
  let voltageDropV: number | null = null;
  let powerWV: number | null = null;

  const lengthRaw = input.length.trim();
  if (lengthRaw !== '') {
    const lengthVal = Number(lengthRaw);
    if (!(lengthVal > 0) || !Number.isFinite(lengthVal)) {
      return { error: 'Trace length must be greater than zero when provided.' };
    }
    const lengthM = lengthToMeters(lengthVal, input.lengthUnit);
    const areaM2 = areaMm2 * 1e-6;
    const rhoT = calculateTemperatureCorrectedResistivity(
      rho0,
      alpha,
      operatingTempC,
      t0C
    );
    resistanceOhm = calculatePCBTraceResistance(rhoT, lengthM, areaM2);
    voltageDropV = calculatePCBVoltageDrop(currentA, resistanceOhm);
    powerWV = calculatePCBPowerDissipation(currentA, resistanceOhm);
  }

  const locLabel = input.location === 'external' ? 'External' : 'Internal';

  return {
    location: input.location,
    currentA,
    widthMil,
    widthMm,
    widthUm: widthMm * 1000,
    widthIn: widthMil / 1000,
    areaMil2,
    areaMm2,
    thicknessMil,
    thicknessMm,
    operatingTempC,
    ambientC,
    deltaTC,
    verifiedCurrentA,
    resistanceOhm,
    voltageDropV,
    powerWV,
    k,
    summaryText: [
      'PCB Trace Width Calculator',
      `Location: ${locLabel} (k=${k})`,
      `I: ${trimNum(currentA)} A`,
      `W: ${trimNum(widthMil)} mil (${trimNum(widthMm)} mm)`,
      `A: ${trimNum(areaMil2)} mil² (${trimNum(areaMm2)} mm²)`,
      `ΔT: ${trimNum(deltaTC)} °C · Top: ${trimNum(operatingTempC)} °C`,
      resistanceOhm != null ? `R: ${trimNum(resistanceOhm)} Ω` : null,
      voltageDropV != null ? `Vdrop: ${trimNum(voltageDropV)} V` : null,
      powerWV != null ? `P: ${trimNum(powerWV)} W` : null,
      'Model: IPC-2221',
    ]
      .filter(Boolean)
      .join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

function milsToMm(mil: number): number {
  return mil * 0.0254;
}

export function formatResultSummary(
  result: PcbTraceWidthResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}

export function formatWidth(
  result: PcbTraceWidthResult,
  unit: WidthUnit
): string {
  const v = widthFromMil(result.widthMil, unit);
  const label =
    unit === 'um' ? 'µm' : unit === 'mil' ? 'mil' : unit === 'mm' ? 'mm' : 'in';
  return `${trimNum(v)} ${label}`;
}

export function formatOptional(n: number | null, unit: string): string {
  if (n == null || !Number.isFinite(n)) return '—';
  return `${trimNum(n)} ${unit}`;
}

export function formatAreaMil2(n: number): string {
  return `${trimNum(n)} mil²`;
}

export function formatAreaMm2(n: number): string {
  return `${trimNum(n)} mm²`;
}
