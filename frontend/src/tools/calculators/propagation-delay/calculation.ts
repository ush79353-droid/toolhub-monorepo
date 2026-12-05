/**
 * Propagation delay — pure engine: t = d / (c × VF).
 */

import {
  DISCLAIMER,
  MATERIAL_VF,
  MODEL_NOTE,
  SPEED_OF_LIGHT_MPS,
  type DielectricMaterial,
  type PropagationDelayInput,
  type PropagationDelayResult,
  type SpeedUnit,
  type TimeUnit,
} from './types';

export { SPEED_OF_LIGHT_MPS, MATERIAL_VF };
import {
  distanceToMeters,
  pickReadableTimeUnit,
  secondsToTime,
  speedFromMps,
} from './units';

function trimNum(n: number, digits = 6): string {
  if (!Number.isFinite(n)) return '—';
  if (Math.abs(n) !== 0 && (Math.abs(n) >= 1e6 || Math.abs(n) < 1e-4)) {
    return n.toExponential(4);
  }
  return String(parseFloat(n.toPrecision(digits)));
}

export function getMaterialVelocityFactor(
  material: DielectricMaterial
): number | null {
  if (material === 'custom') return null;
  return MATERIAL_VF[material];
}

export function calculatePropagationSpeed(
  velocityFactor: number,
  c: number = SPEED_OF_LIGHT_MPS
): number {
  if (!(velocityFactor > 0)) {
    throw new Error('Velocity factor must be greater than zero.');
  }
  return c * velocityFactor;
}

export function calculateVelocityFactor(
  speedMps: number,
  c: number = SPEED_OF_LIGHT_MPS
): number {
  if (!(c > 0)) throw new Error('Speed of light must be positive.');
  return speedMps / c;
}

export function calculatePropagationDelay(
  distanceM: number,
  velocityFactor: number,
  c: number = SPEED_OF_LIGHT_MPS
): number {
  if (!(distanceM >= 0)) {
    throw new Error('Distance must be nonnegative.');
  }
  if (!(velocityFactor > 0)) {
    throw new Error('Velocity factor must be greater than zero.');
  }
  const v = calculatePropagationSpeed(velocityFactor, c);
  return distanceM / v;
}

/** Reverse: d = t × c × VF */
export function calculateDistance(
  delayS: number,
  velocityFactor: number,
  c: number = SPEED_OF_LIGHT_MPS
): number {
  if (!(delayS >= 0)) throw new Error('Delay must be nonnegative.');
  return delayS * calculatePropagationSpeed(velocityFactor, c);
}

export function convertPropagationDelay(
  input: PropagationDelayInput
): PropagationDelayResult | { error: string } {
  const distanceM = distanceToMeters(
    Number(input.distance),
    input.distanceUnit
  );
  const vf = Number(input.velocityFactor);

  if (!Number.isFinite(distanceM) || distanceM < 0) {
    return { error: 'Distance must be a nonnegative finite number.' };
  }
  if (!Number.isFinite(vf) || !(vf > 0)) {
    return { error: 'Velocity factor must be greater than zero.' };
  }
  if (vf > 1) {
    return {
      error:
        'Velocity factor must be ≤ 1 for conventional passive transmission media.',
    };
  }

  let speedMps: number;
  let delayS: number;
  try {
    speedMps = calculatePropagationSpeed(vf);
    delayS = calculatePropagationDelay(distanceM, vf);
  } catch (e) {
    return {
      error:
        e instanceof Error ? e.message : 'Propagation delay calculation failed.',
    };
  }

  const materialLabel =
    input.material === 'custom'
      ? 'Custom'
      : input.material.toUpperCase();

  return {
    distanceM,
    material: input.material,
    velocityFactor: vf,
    speedMps,
    delayS,
    summaryText: [
      'Propagation Delay Calculator',
      `Distance: ${trimNum(distanceM)} m`,
      `Material: ${materialLabel}`,
      `VF: ${trimNum(vf)}`,
      `Speed: ${trimNum(speedMps)} m/s`,
      `Delay: ${trimNum(delayS)} s (${trimNum(delayS * 1e9)} ns)`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PropagationDelayResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}

export function formatSpeed(mps: number, unit: SpeedUnit): string {
  const v = speedFromMps(mps, unit);
  const label =
    unit === 'mps'
      ? 'm/s'
      : unit === 'kmps'
        ? 'km/s'
        : unit === 'kmph'
          ? 'km/h'
          : unit === 'mips'
            ? 'mi/s'
            : 'mi/h';
  return `${trimNum(v)} ${label}`;
}

export function formatDelay(
  delayS: number,
  unit: TimeUnit | 'auto'
): string {
  const u = unit === 'auto' ? pickReadableTimeUnit(delayS) : unit;
  const v = secondsToTime(delayS, u);
  const label =
    u === 's'
      ? 's'
      : u === 'ms'
        ? 'ms'
        : u === 'us'
          ? 'μs'
          : u === 'ns'
            ? 'ns'
            : 'ps';
  return `${trimNum(v)} ${label}`;
}

export function formatOptional(n: number, unit: string): string {
  if (!Number.isFinite(n)) return '—';
  return `${trimNum(n)} ${unit}`;
}

/** Worked examples for article / tests. */
export function exampleLongHaulDelayS(distanceKm = 5667): number {
  return calculatePropagationDelay(distanceKm * 1000, 1);
}

export function exampleEthernetDelayS(
  distanceM = 3,
  vf = 0.65
): number {
  return calculatePropagationDelay(distanceM, vf);
}
