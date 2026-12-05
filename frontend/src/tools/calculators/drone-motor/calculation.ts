/**
 * Drone Motor Calculator — pure engine (grams internally).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type DroneMotorResult,
  type WeightUnit,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function convertWeightToGrams(
  value: number,
  unit: WeightUnit
): number {
  return unit === 'kg' ? value * 1000 : value;
}

export function convertGramsToUnit(
  grams: number,
  unit: WeightUnit
): number {
  return unit === 'kg' ? grams / 1000 : grams;
}

export function calculateTotalDroneWeightG(
  droneG: number,
  batteryG: number,
  equipmentG: number
): number {
  return clean(droneG + batteryG + equipmentG);
}

export function calculateRequiredTotalThrustG(
  totalWeightG: number,
  thrustRatio: number
): number {
  return clean(totalWeightG * thrustRatio);
}

export function calculateThrustPerMotorG(
  totalThrustG: number,
  motorCount: number
): number {
  if (!(motorCount > 0)) return NaN;
  return clean(totalThrustG / motorCount);
}

export function formatWeight(grams: number, unit: WeightUnit): string {
  if (!Number.isFinite(grams)) return '—';
  const v = convertGramsToUnit(grams, unit);
  return `${Number(v.toPrecision(6))} ${unit}`;
}

export function formatThrust(grams: number, unit: WeightUnit): string {
  return formatWeight(grams, unit);
}

export function formatRatio(ratio: number): string {
  if (!Number.isFinite(ratio)) return '—';
  return `${Number(ratio.toPrecision(6))}:1`;
}

export function generateDroneMotorResult(opts: {
  droneG: number;
  batteryG: number;
  equipmentG: number;
  thrustRatio: number;
  motorCount: number;
  totalUnit: WeightUnit;
  thrustUnit: WeightUnit;
}): DroneMotorResult {
  const totalWeightG = calculateTotalDroneWeightG(
    opts.droneG,
    opts.batteryG,
    opts.equipmentG
  );
  const totalThrustG = calculateRequiredTotalThrustG(
    totalWeightG,
    opts.thrustRatio
  );
  const thrustPerMotorG = calculateThrustPerMotorG(
    totalThrustG,
    opts.motorCount
  );

  return {
    totalWeightG,
    totalThrustG,
    thrustPerMotorG,
    thrustRatio: opts.thrustRatio,
    motorCount: opts.motorCount,
    displayTotalWeight: formatWeight(totalWeightG, opts.totalUnit),
    displayTotalThrust: formatThrust(totalThrustG, opts.thrustUnit),
    displayThrustPerMotor: formatThrust(thrustPerMotorG, opts.thrustUnit),
    displayRatio: formatRatio(opts.thrustRatio),
    summaryText: [
      'Drone Motor Calculator',
      `Total weight: ${formatWeight(totalWeightG, opts.totalUnit)}`,
      `T/W ratio: ${formatRatio(opts.thrustRatio)}`,
      `Motors: ${opts.motorCount}`,
      `Total thrust: ${formatThrust(totalThrustG, opts.thrustUnit)}`,
      `Per motor: ${formatThrust(thrustPerMotorG, opts.thrustUnit)}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DroneMotorResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
