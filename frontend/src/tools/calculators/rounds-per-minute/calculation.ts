import type { RpmResult, TimeUnit } from './types';
import { DISCLAIMER, MODEL_NOTE, TIME_UNIT_OPTIONS } from './types';

export function timeUnitLabel(unit: TimeUnit): string {
  return TIME_UNIT_OPTIONS.find((o) => o.value === unit)?.label ?? unit;
}

/** Convert duration to seconds. */
export function convertTimeToSeconds(time: number, unit: TimeUnit): number {
  if (!(time > 0) || !Number.isFinite(time)) {
    throw new Error('Time must be a positive finite number.');
  }
  switch (unit) {
    case 'seconds':
      return time;
    case 'minutes':
      return time * 60;
    case 'hours':
      return time * 3600;
    default: {
      const _exhaustive: never = unit;
      throw new Error(`Invalid time unit: ${_exhaustive}`);
    }
  }
}

export function convertTimeToMinutes(time: number, unit: TimeUnit): number {
  return convertTimeToSeconds(time, unit) / 60;
}

/**
 * RPM = (N / T_seconds) × 60
 * Equivalent: N / T_minutes, or N / (T_hours × 60).
 */
export function calculateRPM(
  rounds: number,
  time: number,
  unit: TimeUnit
): number {
  if (!(rounds > 0) || !Number.isFinite(rounds)) {
    throw new Error('Rounds must be a positive finite number.');
  }
  const seconds = convertTimeToSeconds(time, unit);
  return (rounds / seconds) * 60;
}

export function formatRPMResult(rpm: number): string {
  if (!Number.isFinite(rpm)) return '—';
  // Round display only; keep up to 4 meaningful decimals, trim trailing zeros
  const rounded =
    Math.abs(rpm) >= 100
      ? Math.round(rpm * 100) / 100
      : Math.abs(rpm) >= 10
        ? Math.round(rpm * 1000) / 1000
        : Math.round(rpm * 10000) / 10000;
  return String(rounded);
}

export function generateRpmResult(params: {
  rounds: number;
  time: number;
  timeUnit: TimeUnit;
}): RpmResult {
  const { rounds, time, timeUnit } = params;
  const timeSeconds = convertTimeToSeconds(time, timeUnit);
  const rpm = calculateRPM(rounds, time, timeUnit);
  if (!Number.isFinite(rpm)) {
    throw new Error('RPM result is not finite.');
  }
  return {
    rounds,
    time,
    timeUnit,
    timeSeconds,
    rpm,
    rpmDisplay: formatRPMResult(rpm),
    timeUnitLabel: timeUnitLabel(timeUnit),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: RpmResult,
  pageUrl: string
): string {
  const unitWord =
    result.time === 1
      ? result.timeUnit.replace(/s$/, '') // second/minute/hour
      : result.timeUnit;
  return [
    'Rounds per Minute Calculator',
    `Rounds: ${result.rounds}`,
    `Time: ${result.time} ${unitWord}`,
    `Result: ${result.rpmDisplay} rounds/minute`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
