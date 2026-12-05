/**
 * PCB trace resistance — pure SI engine (no React / HTTP / Mongo).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type PcbTraceResistanceInput,
  type PcbTraceResistanceResult,
  type ResistanceUnit,
} from './types';
import {
  dimToMillimeters,
  lengthToMeters,
  ohmToDisplay,
  toAmperes,
  toCelsius,
} from './units';

function trimNum(n: number, digits = 6): string {
  if (!Number.isFinite(n)) return '—';
  return String(parseFloat(n.toPrecision(digits)));
}

export function calculateCopperCrossSectionM2(
  widthM: number,
  thicknessM: number
): number {
  return widthM * thicknessM;
}

export function calculateTemperatureCorrectedResistivity(
  rho0: number,
  alpha: number,
  tC: number,
  t0C: number
): number {
  return rho0 * (1 + alpha * (tC - t0C));
}

export function calculatePCBTraceResistance(
  rhoOhmM: number,
  lengthM: number,
  areaM2: number
): number {
  if (!(areaM2 > 0)) throw new Error('Cross-section must be positive.');
  if (!(lengthM > 0)) throw new Error('Length must be positive.');
  if (!(rhoOhmM > 0)) throw new Error('Resistivity must be positive.');
  return (rhoOhmM * lengthM) / areaM2;
}

export function calculateVoltageDrop(
  currentA: number,
  resistanceOhm: number
): number {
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
  if (!(areaMm2 > 0)) throw new Error('Area must be positive.');
  return currentA / areaMm2;
}

export function convertPcbTraceResistance(
  input: PcbTraceResistanceInput
): PcbTraceResistanceResult | { error: string } {
  const widthMm = dimToMillimeters(Number(input.width), input.widthUnit);
  const thicknessMm = dimToMillimeters(
    Number(input.thickness),
    input.thicknessUnit
  );
  const lengthM = lengthToMeters(Number(input.length), input.lengthUnit);
  const evalTempC = toCelsius(Number(input.ambient), input.ambientUnit);
  const rho0 = Number(input.resistivity);
  const alpha = Number(input.alpha);
  const t0C = Number(input.t0);

  if (!(widthMm > 0 && thicknessMm > 0 && lengthM > 0)) {
    return { error: 'Width, length, and thickness must be greater than zero.' };
  }
  if (!Number.isFinite(evalTempC) || evalTempC < -273.15) {
    return { error: 'Ambient / evaluation temperature is invalid.' };
  }
  if (!(rho0 > 0) || !(alpha >= 0) || !Number.isFinite(t0C)) {
    return { error: 'Resistivity must be > 0; α ≥ 0; T₀ must be finite.' };
  }

  const widthM = widthMm / 1000;
  const thicknessM = thicknessMm / 1000;
  const areaM2 = calculateCopperCrossSectionM2(widthM, thicknessM);
  const areaMm2 = widthMm * thicknessMm;

  const rhoT = calculateTemperatureCorrectedResistivity(
    rho0,
    alpha,
    evalTempC,
    t0C
  );
  const resistanceOhm = calculatePCBTraceResistance(rhoT, lengthM, areaM2);
  const resistanceAtRefOhm = calculatePCBTraceResistance(rho0, lengthM, areaM2);
  const resistancePerMeter = resistanceOhm / lengthM;
  const conductanceS = 1 / resistanceOhm;

  let currentA: number | null = null;
  let voltageDropV: number | null = null;
  let powerWV: number | null = null;
  let currentDensityAPerMm2: number | null = null;

  const currentRaw = input.current.trim();
  if (currentRaw !== '') {
    const cVal = Number(currentRaw);
    if (!(cVal > 0) || !Number.isFinite(cVal)) {
      return { error: 'Current must be greater than zero when provided.' };
    }
    currentA = toAmperes(cVal, input.currentUnit);
    voltageDropV = calculateVoltageDrop(currentA, resistanceOhm);
    powerWV = calculatePowerDissipation(currentA, resistanceOhm);
    currentDensityAPerMm2 = calculateCurrentDensity(currentA, areaMm2);
  }

  return {
    resistanceOhm,
    resistanceAtRefOhm,
    rhoT,
    areaMm2,
    areaM2,
    evalTempC,
    t0C,
    resistancePerMeter,
    conductanceS,
    voltageDropV,
    powerWV,
    currentDensityAPerMm2,
    currentA,
    summaryText: [
      'PCB Trace Resistance Calculator',
      `R(${trimNum(evalTempC)} °C): ${trimNum(resistanceOhm)} Ω`,
      `R(${trimNum(t0C)} °C ref): ${trimNum(resistanceAtRefOhm)} Ω`,
      `A: ${trimNum(areaMm2)} mm²`,
      `ρ(T): ${rhoT.toExponential(4)} Ω·m`,
      `R/L: ${trimNum(resistancePerMeter)} Ω/m`,
      voltageDropV != null ? `Vdrop: ${trimNum(voltageDropV)} V` : null,
      powerWV != null ? `P: ${trimNum(powerWV)} W` : null,
    ]
      .filter(Boolean)
      .join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PcbTraceResistanceResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}

export function formatResistance(
  ohm: number,
  unit: ResistanceUnit
): string {
  const v = ohmToDisplay(ohm, unit);
  const label =
    unit === 'ohm'
      ? 'Ω'
      : unit === 'mohm'
        ? 'mΩ'
        : unit === 'uohm'
          ? 'µΩ'
          : 'kΩ';
  return `${trimNum(v)} ${label}`;
}

export function formatOptional(n: number | null, unit: string): string {
  if (n == null || !Number.isFinite(n)) return '—';
  return `${trimNum(n)} ${unit}`;
}
