/**
 * PCB trace current — IPC-2221 + SI resistance helpers (pure engine).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type PcbTraceCurrentInput,
  type PcbTraceCurrentResult,
  type TraceLocation,
} from './types';
import {
  dimToMillimeters,
  lengthToMeters,
  millimetersToMils,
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

/** Cross-sectional area in mm² from width/thickness in mm. */
export function calculateTraceCrossSectionMm2(
  widthMm: number,
  thicknessMm: number
): number {
  return widthMm * thicknessMm;
}

/** Cross-sectional area in mil² (required by IPC-2221). */
export function calculateTraceCrossSectionMil2(
  widthMm: number,
  thicknessMm: number
): number {
  const wMil = millimetersToMils(widthMm);
  const tMil = millimetersToMils(thicknessMm);
  return wMil * tMil;
}

/**
 * IPC-2221: I = k × ΔT^0.44 × A^0.725
 * A must be in square mils.
 */
export function calculatePCBTraceCurrent(
  location: TraceLocation,
  deltaTC: number,
  areaMil2: number
): number {
  if (deltaTC < 0 || areaMil2 <= 0) {
    throw new Error('ΔT must be ≥ 0 and area > 0 for IPC-2221.');
  }
  const k = ipc2221K(location);
  // ΔT = 0 → I = 0 (no permitted rise)
  if (deltaTC === 0) return 0;
  return k * Math.pow(deltaTC, 0.44) * Math.pow(areaMil2, 0.725);
}

export function calculateInternalTraceCurrent(
  deltaTC: number,
  areaMil2: number
): number {
  return calculatePCBTraceCurrent('internal', deltaTC, areaMil2);
}

export function calculateExternalTraceCurrent(
  deltaTC: number,
  areaMil2: number
): number {
  return calculatePCBTraceCurrent('external', deltaTC, areaMil2);
}

export function calculateTraceOperatingTemperature(
  ambientC: number,
  deltaTC: number
): number {
  return ambientC + deltaTC;
}

/** Temperature-corrected resistivity at operating temperature. */
export function calculateTemperatureCorrectedResistivity(
  rho20: number,
  alpha: number,
  operatingTempC: number
): number {
  return rho20 * (1 + alpha * (operatingTempC - 20));
}

export function calculateTraceResistance(
  rhoOhmM: number,
  lengthM: number,
  areaM2: number
): number {
  if (areaM2 <= 0) throw new Error('Area must be positive for resistance.');
  return (rhoOhmM * lengthM) / areaM2;
}

export function calculateVoltageDrop(currentA: number, resistanceOhm: number): number {
  return currentA * resistanceOhm;
}

export function calculatePowerDissipation(
  currentA: number,
  resistanceOhm: number
): number {
  return currentA * currentA * resistanceOhm;
}

export function calculateCurrentDensity(
  currentA: number,
  areaMm2: number
): number {
  if (areaMm2 <= 0) throw new Error('Area must be positive for density.');
  return currentA / areaMm2;
}

export function convertPcbTraceCurrent(
  input: PcbTraceCurrentInput
): PcbTraceCurrentResult | { error: string } {
  const widthMm = dimToMillimeters(Number(input.width), input.widthUnit);
  const thicknessMm = dimToMillimeters(
    Number(input.thickness),
    input.thicknessUnit
  );
  const deltaT = Number(input.deltaT);
  const ambient = Number(input.ambient);
  const rho20 = Number(input.resistivity);
  const alpha = Number(input.alpha);

  if (!(widthMm > 0 && thicknessMm > 0)) {
    return { error: 'Width and thickness must be greater than zero.' };
  }
  if (!(deltaT >= 0) || !Number.isFinite(deltaT)) {
    return { error: 'Temperature rise must be a non-negative number.' };
  }
  if (!Number.isFinite(ambient)) {
    return { error: 'Ambient temperature must be a finite number.' };
  }
  if (!(rho20 > 0) || !(alpha >= 0)) {
    return { error: 'Resistivity must be > 0 and α ≥ 0.' };
  }

  const areaMm2 = calculateTraceCrossSectionMm2(widthMm, thicknessMm);
  const areaMil2 = calculateTraceCrossSectionMil2(widthMm, thicknessMm);
  let maxCurrentA: number;
  try {
    maxCurrentA = calculatePCBTraceCurrent(
      input.location,
      deltaT,
      areaMil2
    );
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : 'IPC-2221 calculation failed.',
    };
  }

  const operatingTempC = calculateTraceOperatingTemperature(ambient, deltaT);
  const currentDensityAPerMm2 = calculateCurrentDensity(maxCurrentA, areaMm2);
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
      rho20,
      alpha,
      operatingTempC
    );
    resistanceOhm = calculateTraceResistance(rhoT, lengthM, areaM2);
    voltageDropV = calculateVoltageDrop(maxCurrentA, resistanceOhm);
    powerWV = calculatePowerDissipation(maxCurrentA, resistanceOhm);
  }

  const locLabel =
    input.location === 'external' ? 'External' : 'Internal';

  return {
    location: input.location,
    maxCurrentA,
    areaMm2,
    areaMil2,
    operatingTempC,
    resistanceOhm,
    voltageDropV,
    powerWV,
    currentDensityAPerMm2,
    k,
    summaryText: [
      'PCB Trace Current Calculator',
      `Location: ${locLabel} (k=${k})`,
      `Imax: ${trimNum(maxCurrentA)} A`,
      `Area: ${trimNum(areaMm2)} mm² (${trimNum(areaMil2)} mil²)`,
      `ΔT: ${trimNum(deltaT)} °C · Top: ${trimNum(operatingTempC)} °C`,
      `J: ${trimNum(currentDensityAPerMm2)} A/mm²`,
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

export function formatResultSummary(
  result: PcbTraceCurrentResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}

export function formatA(n: number): string {
  return `${trimNum(n)} A`;
}

export function formatMm2(n: number): string {
  return `${trimNum(n)} mm²`;
}

export function formatOptional(
  n: number | null,
  unit: string
): string {
  if (n == null || !Number.isFinite(n)) return '—';
  return `${trimNum(n)} ${unit}`;
}

/** Sample Imax vs width for chart (fixed T, ΔT, location). */
export function sampleCurrentVsWidth(
  location: TraceLocation,
  thicknessMm: number,
  deltaTC: number,
  widthsMm: number[]
): { widthMm: number; currentA: number }[] {
  return widthsMm.map((w) => {
    const areaMil2 = calculateTraceCrossSectionMil2(w, thicknessMm);
    return {
      widthMm: w,
      currentA: calculatePCBTraceCurrent(location, deltaTC, areaMil2),
    };
  });
}
