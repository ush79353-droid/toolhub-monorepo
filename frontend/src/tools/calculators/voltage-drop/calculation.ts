/**
 * Voltage drop engine — DC, single-phase AC, three-phase AC.
 * NEC: Ch.9 Tables 8/9. Estimated: ρ·L/A. Other: custom R/X.
 */

import { feetToMeters, metersToFeet } from '@/tools/electrical/conductor';
import { estimatedResistanceOhmPerMeter } from './awg-reference';
import {
  getNecConductorData,
  getNecDcResistance,
  type NecConduit,
  type NecMaterial,
  type NecWireSizeId,
} from './nec-table9';
import {
  DISCLAIMER,
  MODEL_NOTE,
  MODE_LABEL,
  PHASE_LABEL,
  type CalcMode,
  type DistanceUnit,
  type ImpedanceUnit,
  type Phase,
  type VoltageDropInput,
  type VoltageDropResult,
} from './types';

const NEC_SIZES = new Set([
  '14',
  '12',
  '10',
  '8',
  '6',
  '4',
  '3',
  '2',
  '1',
  '1/0',
  '2/0',
  '3/0',
  '4/0',
  '250',
  '300',
  '350',
  '400',
  '500',
  '600',
  '750',
  '1000',
]);

export function isNecWireSize(id: string): id is NecWireSizeId {
  return NEC_SIZES.has(id);
}

export function convertDistanceToFeet(
  distance: number,
  unit: DistanceUnit,
): number {
  return unit === 'ft' ? distance : metersToFeet(distance);
}

export function convertDistanceToMeters(
  distance: number,
  unit: DistanceUnit,
): number {
  return unit === 'm' ? distance : feetToMeters(distance);
}

/** Normalize custom impedance to Ω / meter. */
export function toOhmPerMeter(value: number, unit: ImpedanceUnit): number {
  switch (unit) {
    case 'ohm_m':
      return value;
    case 'ohm_km':
      return value / 1000;
    case 'ohm_1000ft':
      return value / 304.8;
    default:
      throw new Error('Unsupported impedance unit.');
  }
}

export function powerFactorAngleParts(pf: number): {
  cosPhi: number;
  sinPhi: number;
} {
  const cosPhi = pf;
  const sinPhi = Math.sqrt(Math.max(0, 1 - pf * pf));
  return { cosPhi, sinPhi };
}

/**
 * Effective series impedance contribution R cosφ + X sinφ (lagging PF).
 * For DC, callers pass X=0 and ignore PF.
 */
export function effectiveZ(r: number, x: number, pf: number): number {
  const { cosPhi, sinPhi } = powerFactorAngleParts(pf);
  return r * cosPhi + x * sinPhi;
}

/** DC two-wire: Vd = 2 I L R (R per unit length, L one-way). */
export function calculateDCVoltageDrop(
  current: number,
  oneWay: number,
  rPerUnit: number,
): number {
  return 2 * current * oneWay * rPerUnit;
}

/** Single-phase AC: Vd = 2 I L (R cosφ + X sinφ). */
export function calculateSinglePhaseVoltageDrop(
  current: number,
  oneWay: number,
  rPerUnit: number,
  xPerUnit: number,
  pf: number,
): number {
  return 2 * current * oneWay * effectiveZ(rPerUnit, xPerUnit, pf);
}

/** Balanced three-phase: Vd = √3 I L (R cosφ + X sinφ). */
export function calculateThreePhaseVoltageDrop(
  current: number,
  oneWay: number,
  rPerUnit: number,
  xPerUnit: number,
  pf: number,
): number {
  return Math.sqrt(3) * current * oneWay * effectiveZ(rPerUnit, xPerUnit, pf);
}

export function calculateVoltageDropCore(
  phase: Phase,
  current: number,
  oneWay: number,
  rPerUnit: number,
  xPerUnit: number,
  pf: number,
): number {
  if (phase === 'dc') {
    return calculateDCVoltageDrop(current, oneWay, rPerUnit);
  }
  if (phase === 'single') {
    return calculateSinglePhaseVoltageDrop(
      current,
      oneWay,
      rPerUnit,
      xPerUnit,
      pf,
    );
  }
  return calculateThreePhaseVoltageDrop(
    current,
    oneWay,
    rPerUnit,
    xPerUnit,
    pf,
  );
}

export function calculateVoltageDropPercentage(
  dropV: number,
  sourceV: number,
): number {
  return (dropV / sourceV) * 100;
}

export function calculateReceivingVoltage(
  sourceV: number,
  dropV: number,
): number {
  return sourceV - dropV;
}

export function formatVoltageResult(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0) || value === 0) return '0';
  const abs = Math.abs(value);
  if (abs !== 0 && (abs < 1e-4 || abs >= 1e6)) {
    return value.toExponential(4);
  }
  const rounded = Number(value.toPrecision(digits + 2));
  return String(rounded);
}

function resolveNecRx(
  size: NecWireSizeId,
  material: NecMaterial,
  conduit: NecConduit,
  phase: Phase,
): { rPerFt: number; xPerFt: number; label: string } {
  if (phase === 'dc') {
    const r1000 = getNecDcResistance(size, material);
    return {
      rPerFt: r1000 / 1000,
      xPerFt: 0,
      label: `${size} (NEC Table 8 DC)`,
    };
  }
  const data = getNecConductorData(size, material, conduit);
  return {
    rPerFt: data.rPer1000Ft / 1000,
    xPerFt: data.xPer1000Ft / 1000,
    label: data.label,
  };
}

export function calculateVoltageDrop(input: VoltageDropInput): VoltageDropResult {
  const voltage = Number(input.voltage);
  const distance = Number(input.distance);
  const loadCurrent = Number(input.loadCurrent);
  const sets = Math.max(1, Math.round(Number(input.conductorSets) || 1));
  const pf =
    input.phase === 'dc' ? 1 : Number(input.powerFactor);
  const tempC = Number(input.temperatureC || '75');

  let rPerUnit: number;
  let xPerUnit: number;
  let length: number;
  let unitLabel: string;
  let wireSizeLabel: string;
  let methodLabel: string;

  if (input.mode === 'nec') {
    if (!isNecWireSize(input.wireSize)) {
      throw new Error(
        'Selected conductor data is unavailable. Choose a NEC Table 9 size or use Estimated resistance.',
      );
    }
    const resolved = resolveNecRx(
      input.wireSize,
      input.material,
      input.conduit,
      input.phase,
    );
    rPerUnit = resolved.rPerFt / sets;
    xPerUnit = resolved.xPerFt / sets;
    length = convertDistanceToFeet(distance, input.distanceUnit);
    unitLabel = 'Ω/ft (after parallel sets)';
    wireSizeLabel = resolved.label;
    methodLabel = `NEC data (${input.phase === 'dc' ? 'Table 8' : 'Table 9'})`;
  } else if (input.mode === 'estimated') {
    const awg = Number(input.wireSize);
    if (!Number.isInteger(awg) || awg < -3 || awg > 40) {
      throw new Error('Please select a supported wire size.');
    }
    const rPerM = estimatedResistanceOhmPerMeter(
      awg,
      input.material,
      Number.isFinite(tempC) ? tempC : 75,
    );
    rPerUnit = rPerM / sets;
    xPerUnit = 0;
    length = convertDistanceToMeters(distance, input.distanceUnit);
    unitLabel = 'Ω/m (estimated, X=0)';
    wireSizeLabel = awg <= 0
      ? ['4/0', '3/0', '2/0', '1/0'][awg + 3]! + ' AWG'
      : `${awg} AWG`;
    methodLabel = 'Estimated resistance (ρ·L/A)';
  } else {
    const rRaw = Number(input.customResistance);
    const xRaw = Number(input.customReactance || '0');
    const rPerM = toOhmPerMeter(rRaw, input.impedanceUnit) / sets;
    const xPerM = toOhmPerMeter(xRaw, input.impedanceUnit) / sets;
    rPerUnit = rPerM;
    xPerUnit = input.phase === 'dc' ? 0 : xPerM;
    length = convertDistanceToMeters(distance, input.distanceUnit);
    unitLabel = 'Ω/m (custom, after sets)';
    wireSizeLabel = input.customDescription.trim() || input.wireSize || 'Custom';
    methodLabel = 'Other (custom R/X)';
  }

  const dropV = calculateVoltageDropCore(
    input.phase,
    loadCurrent,
    length,
    rPerUnit,
    xPerUnit,
    pf,
  );
  const percent = calculateVoltageDropPercentage(dropV, voltage);
  const receiving = calculateReceivingVoltage(voltage, dropV);

  const guidelineNote =
    percent <= 3
      ? 'Informational: drop ≤ 3% of source (common design guideline — not a universal NEC mandate).'
      : percent <= 5
        ? 'Informational: drop is between 3% and 5% of source (common design guideline range — verify with applicable code).'
        : 'Informational: drop exceeds 5% of source. Review conductor size, length, and load (guideline only — not a compliance ruling).';

  const primaryValue = `${formatVoltageResult(dropV)} V`;
  const breakdown = [
    `Method: ${methodLabel}`,
    `Voltage drop: ${formatVoltageResult(dropV)} V (${formatVoltageResult(percent)}%)`,
    `Source: ${formatVoltageResult(voltage)} V → Receiving: ${formatVoltageResult(receiving)} V`,
    `Load current: ${formatVoltageResult(loadCurrent)} A`,
    `Material: ${input.material}`,
    `Wire: ${wireSizeLabel}`,
    `Phase: ${PHASE_LABEL[input.phase]}`,
    `One-way distance: ${formatVoltageResult(distance)} ${input.distanceUnit} (${sets} set${sets === 1 ? '' : 's'})`,
    `R: ${formatVoltageResult(rPerUnit)} ${unitLabel}`,
    `X: ${formatVoltageResult(xPerUnit)} ${unitLabel}`,
    input.phase === 'dc'
      ? 'Power factor: n/a (DC)'
      : `Power factor: ${formatVoltageResult(pf)}`,
  ].join('\n');

  return {
    mode: input.mode as CalcMode,
    methodLabel,
    voltageDropV: dropV,
    voltageDropPercent: percent,
    sourceVoltage: voltage,
    receivingVoltage: receiving,
    loadCurrent,
    material: input.material,
    wireSizeLabel,
    phaseLabel: PHASE_LABEL[input.phase],
    distanceOneWay: distance,
    distanceUnit: input.distanceUnit,
    resistancePerUnit: rPerUnit,
    reactancePerUnit: xPerUnit,
    resistanceUnitLabel: unitLabel,
    powerFactor: input.phase === 'dc' ? null : pf,
    conductorSets: sets,
    guidelineNote,
    primaryLabel: 'Voltage Drop',
    primaryValue,
    breakdown,
    summaryText: [
      'Voltage Drop Calculator — Omega Calculators',
      '',
      `Mode: ${MODE_LABEL[input.mode]}`,
      breakdown,
      '',
      MODEL_NOTE,
      DISCLAIMER,
    ].join('\n'),
  };
}
