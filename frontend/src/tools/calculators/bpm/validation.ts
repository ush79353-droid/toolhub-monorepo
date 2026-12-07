import { calculateBpmResult, bpmFromBeatCount } from './calculation';
import type { BpmFieldErrors, BpmInput, BpmResult } from './types';

function parsePositive(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (!/^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function evaluateBpm(input: BpmInput): {
  errors: BpmFieldErrors;
  result: BpmResult | null;
  derivedBpmFromCount: number | null;
} {
  const errors: BpmFieldErrors = {};

  const bpmParsed = parsePositive(input.bpm);
  if (bpmParsed.blank) {
    errors.bpm = 'Enter a BPM greater than zero.';
  } else if (
    bpmParsed.invalid ||
    bpmParsed.value === null ||
    bpmParsed.value <= 0
  ) {
    errors.bpm = 'BPM must be a positive number.';
  } else if (bpmParsed.value > 1000) {
    errors.bpm = 'BPM is unrealistically large for this calculator.';
  }

  let derivedBpmFromCount: number | null = null;
  const beats = parsePositive(input.countBeats);
  const secs = parsePositive(input.countSeconds);
  const countTouched = !beats.blank || !secs.blank;
  if (countTouched) {
    if (beats.blank || beats.invalid || beats.value === null || beats.value <= 0) {
      errors.countBeats = 'Enter a positive beat count.';
    }
    if (secs.blank || secs.invalid || secs.value === null || secs.value <= 0) {
      errors.countSeconds = 'Enter a positive elapsed time in seconds.';
    }
    if (
      beats.value != null &&
      secs.value != null &&
      beats.value > 0 &&
      secs.value > 0 &&
      !errors.countBeats &&
      !errors.countSeconds
    ) {
      derivedBpmFromCount = bpmFromBeatCount(beats.value, secs.value);
      if (!Number.isFinite(derivedBpmFromCount) || derivedBpmFromCount <= 0) {
        errors.form = 'Beat-count calculation produced an invalid BPM.';
        derivedBpmFromCount = null;
      }
    }
  }

  if (Object.keys(errors).length > 0 || bpmParsed.value == null) {
    return { errors, result: null, derivedBpmFromCount };
  }

  const result = calculateBpmResult({
    bpm: bpmParsed.value,
    timeSignature: input.timeSignature,
    beatUnit: input.beatUnit,
  });

  if (
    !Number.isFinite(result.beatDurationMs) ||
    !Number.isFinite(result.barDurationMs)
  ) {
    errors.form = 'Calculation produced a non-finite result.';
    return { errors, result: null, derivedBpmFromCount };
  }

  return { errors, result, derivedBpmFromCount };
}
