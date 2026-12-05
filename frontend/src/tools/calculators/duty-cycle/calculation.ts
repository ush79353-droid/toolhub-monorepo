/**
 * Duty Cycle Calculator — pure engine (nanoseconds internally).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type DutyCycleResult,
  type TimeUnit,
} from './types';

/** Nanoseconds per unit. */
const NS_PER: Record<TimeUnit, number> = {
  ns: 1,
  us: 1e3,
  ms: 1e6,
  s: 1e9,
};

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function convertTimeToNanoseconds(
  value: number,
  unit: TimeUnit
): number {
  return value * NS_PER[unit];
}

export function convertNanosecondsToTime(
  ns: number,
  unit: TimeUnit
): number {
  return ns / NS_PER[unit];
}

export function calculateDutyCyclePct(
  pulseOnNs: number,
  periodNs: number
): number {
  if (!(periodNs > 0)) return NaN;
  return clean((pulseOnNs / periodNs) * 100);
}

export function calculatePulseWidthNs(
  dutyPct: number,
  periodNs: number
): number {
  return clean((dutyPct / 100) * periodNs);
}

export function calculatePulseOffNs(
  periodNs: number,
  pulseOnNs: number
): number {
  return clean(periodNs - pulseOnNs);
}

export function calculateFrequencyHz(periodNs: number): number {
  if (!(periodNs > 0)) return NaN;
  const periodS = periodNs / 1e9;
  return clean(1 / periodS);
}

export function formatTime(ns: number, unit: TimeUnit): string {
  if (!Number.isFinite(ns)) return '—';
  const v = convertNanosecondsToTime(ns, unit);
  const label = unit === 'us' ? 'µs' : unit;
  return `${Number(v.toPrecision(6))} ${label}`;
}

export function formatDutyCycle(pct: number): string {
  if (!Number.isFinite(pct)) return '—';
  return `${Number(pct.toPrecision(6))} %`;
}

export function formatFrequency(hz: number): string {
  if (!Number.isFinite(hz) || hz < 0) return '—';
  if (hz >= 1e6) {
    return `${Number((hz / 1e6).toPrecision(6))} MHz`;
  }
  if (hz >= 1e3) {
    return `${Number((hz / 1e3).toPrecision(6))} kHz`;
  }
  return `${Number(hz.toPrecision(6))} Hz`;
}

export function generateDutyCycleResult(opts: {
  pulseOnNs: number;
  periodNs: number;
  resultTimeUnit: TimeUnit;
}): DutyCycleResult {
  const dutyCyclePct = calculateDutyCyclePct(
    opts.pulseOnNs,
    opts.periodNs
  );
  const pulseOffNs = calculatePulseOffNs(opts.periodNs, opts.pulseOnNs);
  const frequencyHz = calculateFrequencyHz(opts.periodNs);
  const u = opts.resultTimeUnit;

  return {
    dutyCyclePct,
    pulseOnNs: opts.pulseOnNs,
    pulseOffNs,
    periodNs: opts.periodNs,
    frequencyHz,
    displayDuty: formatDutyCycle(dutyCyclePct),
    displayPulseOn: formatTime(opts.pulseOnNs, u),
    displayPulseOff: formatTime(pulseOffNs, u),
    displayPeriod: formatTime(opts.periodNs, u),
    displayFrequency: formatFrequency(frequencyHz),
    summaryText: [
      'Duty Cycle Calculator',
      `Duty cycle: ${formatDutyCycle(dutyCyclePct)}`,
      `Pulse width (tON): ${formatTime(opts.pulseOnNs, u)}`,
      `Pulse-off (tOFF): ${formatTime(pulseOffNs, u)}`,
      `Period (T): ${formatTime(opts.periodNs, u)}`,
      `Frequency: ${formatFrequency(frequencyHz)}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DutyCycleResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
