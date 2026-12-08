/**
 * Engine HP from quarter-mile ET or trap speed (lb / s / mph internally).
 */

import {
  DISCLAIMER,
  ET_CONSTANT,
  MODEL_NOTE,
  SPEED_UNIT_SHORT,
  TIME_UNIT_SHORT,
  TRAP_CONSTANT,
  WEIGHT_UNIT_SHORT,
  type EtInput,
  type EtResult,
  type SpeedUnit,
  type TimeUnit,
  type TrapInput,
  type TrapResult,
  type WeightUnit,
} from './types';

export { DISCLAIMER, MODEL_NOTE, ET_CONSTANT, TRAP_CONSTANT };

const WEIGHT_TO_LB: Record<WeightUnit, number> = {
  lb: 1,
  kg: 2.2046226218,
  t: 2204.6226218,
  st: 14,
};

const TIME_TO_S: Record<TimeUnit, number> = {
  s: 1,
  ms: 0.001,
  min: 60,
};

const SPEED_TO_MPH: Record<SpeedUnit, number> = {
  mph: 1,
  kmh: 0.6213711922,
  ms: 2.2369362921,
  fts: 0.6818181818,
};

export function convertWeightToPounds(
  value: number,
  unit: WeightUnit,
): number {
  return value * WEIGHT_TO_LB[unit];
}

export function convertWeightFromPounds(
  lb: number,
  unit: WeightUnit,
): number {
  return lb / WEIGHT_TO_LB[unit];
}

export function convertTimeToSeconds(value: number, unit: TimeUnit): number {
  return value * TIME_TO_S[unit];
}

export function convertTimeFromSeconds(s: number, unit: TimeUnit): number {
  return s / TIME_TO_S[unit];
}

export function convertSpeedToMph(value: number, unit: SpeedUnit): number {
  return value * SPEED_TO_MPH[unit];
}

export function convertSpeedFromMph(mph: number, unit: SpeedUnit): number {
  return mph / SPEED_TO_MPH[unit];
}

export function formatHp(value: number, digits = 6): string {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0)) return '0';
  const abs = Math.abs(value);
  if (abs !== 0 && (abs < 1e-3 || abs >= 1e7)) {
    return value.toExponential(4);
  }
  return String(Number(value.toPrecision(digits)));
}

function assertFinite(n: number, label: string): number {
  if (!Number.isFinite(n)) throw new Error(`${label} is not a finite value.`);
  return n;
}

function assertPositive(n: number, label: string): number {
  if (!(n > 0)) throw new Error(`${label} must be greater than zero.`);
  return n;
}

export function calculateHorsepowerFromET(
  weightLb: number,
  etSeconds: number,
): number {
  const w = assertPositive(assertFinite(weightLb, 'Weight'), 'Weight');
  const et = assertPositive(assertFinite(etSeconds, 'Elapsed time'), 'Elapsed time');
  const ratio = et / ET_CONSTANT;
  const cubed = ratio * ratio * ratio;
  const hp = assertFinite(w / cubed, 'Horsepower');
  if (!(hp > 0)) throw new Error('Horsepower must be greater than zero.');
  return hp;
}

export function calculateHorsepowerFromTrapSpeed(
  weightLb: number,
  speedMph: number,
): number {
  const w = assertPositive(assertFinite(weightLb, 'Weight'), 'Weight');
  const v = assertPositive(assertFinite(speedMph, 'Trap speed'), 'Trap speed');
  const ratio = v / TRAP_CONSTANT;
  const hp = assertFinite(w * ratio * ratio * ratio, 'Horsepower');
  if (!(hp > 0)) throw new Error('Horsepower must be greater than zero.');
  return hp;
}

export function calculateEtHorsepower(args: {
  weight: number;
  weightUnit: WeightUnit;
  et: number;
  timeUnit: TimeUnit;
}): EtResult {
  const weightLb = convertWeightToPounds(args.weight, args.weightUnit);
  const etSeconds = convertTimeToSeconds(args.et, args.timeUnit);
  const horsepower = calculateHorsepowerFromET(weightLb, etSeconds);
  const breakdown = [
    'HP = Weight / (ET / 5.825)³',
    `Inputs: ${formatHp(args.weight)} ${WEIGHT_UNIT_SHORT[args.weightUnit]}, ${formatHp(args.et)} ${TIME_UNIT_SHORT[args.timeUnit]}`,
    `Normalized: W = ${formatHp(weightLb)} lb, ET = ${formatHp(etSeconds)} s`,
    `HP = ${formatHp(weightLb)} / (${formatHp(etSeconds)} / ${ET_CONSTANT})³`,
    `Estimated horsepower ≈ ${formatHp(horsepower)} HP`,
  ].join('\n');

  return {
    weightLb,
    etSeconds,
    horsepower,
    weightInput: args.weight,
    weightUnit: args.weightUnit,
    etInput: args.et,
    timeUnit: args.timeUnit,
    formulaUsed: 'HP = Weight / (ET / 5.825)³',
    breakdown,
    summaryText: `Estimated engine horsepower (ET): ${formatHp(horsepower)} HP`,
  };
}

export function calculateTrapHorsepower(args: {
  weight: number;
  weightUnit: WeightUnit;
  speed: number;
  speedUnit: SpeedUnit;
}): TrapResult {
  const weightLb = convertWeightToPounds(args.weight, args.weightUnit);
  const speedMph = convertSpeedToMph(args.speed, args.speedUnit);
  const horsepower = calculateHorsepowerFromTrapSpeed(weightLb, speedMph);
  const breakdown = [
    'HP = Weight × (Speed / 234)³',
    `Inputs: ${formatHp(args.weight)} ${WEIGHT_UNIT_SHORT[args.weightUnit]}, ${formatHp(args.speed)} ${SPEED_UNIT_SHORT[args.speedUnit]}`,
    `Normalized: W = ${formatHp(weightLb)} lb, V = ${formatHp(speedMph)} mph`,
    `HP = ${formatHp(weightLb)} × (${formatHp(speedMph)} / ${TRAP_CONSTANT})³`,
    `Estimated horsepower ≈ ${formatHp(horsepower)} HP`,
  ].join('\n');

  return {
    weightLb,
    speedMph,
    horsepower,
    weightInput: args.weight,
    weightUnit: args.weightUnit,
    speedInput: args.speed,
    speedUnit: args.speedUnit,
    formulaUsed: 'HP = Weight × (Speed / 234)³',
    breakdown,
    summaryText: `Estimated engine horsepower (trap): ${formatHp(horsepower)} HP`,
  };
}

export function formatEtSummary(result: EtResult, pageUrl: string): string {
  return [
    'Engine Horsepower Calculator — ET Method',
    result.breakdown,
    pageUrl,
  ].join('\n');
}

export function formatTrapSummary(result: TrapResult, pageUrl: string): string {
  return [
    'Engine Horsepower Calculator — Trap-Speed Method',
    result.breakdown,
    pageUrl,
  ].join('\n');
}

export function rescaleWeight(
  value: number,
  from: WeightUnit,
  to: WeightUnit,
): number {
  return convertWeightFromPounds(convertWeightToPounds(value, from), to);
}

export function rescaleTime(
  value: number,
  from: TimeUnit,
  to: TimeUnit,
): number {
  return convertTimeFromSeconds(convertTimeToSeconds(value, from), to);
}

export function rescaleSpeed(
  value: number,
  from: SpeedUnit,
  to: SpeedUnit,
): number {
  return convertSpeedFromMph(convertSpeedToMph(value, from), to);
}

export function etHasAnyValue(input: EtInput): boolean {
  return input.weight.trim() !== '' || input.et.trim() !== '';
}

export function trapHasAnyValue(input: TrapInput): boolean {
  return input.weight.trim() !== '' || input.speed.trim() !== '';
}
