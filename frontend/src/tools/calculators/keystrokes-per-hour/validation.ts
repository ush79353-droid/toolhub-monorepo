/**
 * Keystrokes per Hour — validation + evaluate (pure).
 */

import {
  computeKeystrokesPerHour,
  convertTypingSpeed,
  syncFieldsFromSpeed,
} from './calculation';
import type {
  KeystrokesPerHourFieldErrors,
  KeystrokesPerHourInput,
  KeystrokesPerHourResult,
  SourceUnit,
} from './types';

function trim(s: string): string {
  return s.trim();
}

function parseNonNeg(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function parsePositive(raw: string): number | null {
  const n = parseNonNeg(raw);
  if (n === null || n <= 0) return null;
  return n;
}

export function validateKeystrokesPerHourInputs(
  input: KeystrokesPerHourInput
): { ok: boolean; errors: KeystrokesPerHourFieldErrors } {
  const errors: KeystrokesPerHourFieldErrors = {};

  const c = parseNonNeg(input.keystrokesPerWord);
  if (trim(input.keystrokesPerWord) === '') {
    errors.keystrokesPerWord = 'Keystrokes per word is required.';
  } else if (c === null || c <= 0) {
    errors.keystrokesPerWord =
      'Keystrokes per word must be a number greater than zero.';
  }

  const sourceField = input.source;
  const sourceRaw = input[sourceField];
  if (trim(sourceRaw) === '') {
    errors[sourceField] = `${sourceField.toUpperCase()} is required.`;
  } else {
    const v = parseNonNeg(sourceRaw);
    if (v === null || v < 0) {
      errors[sourceField] =
        `${sourceField.toUpperCase()} must be a nonnegative number.`;
    }
  }

  if (input.showEstimator) {
    const s = parseNonNeg(input.estimateSpeedKph);
    if (s === null || s < 0) {
      errors.estimateSpeedKph = 'Estimate speed (KPH) must be nonnegative.';
    }
    const d = parsePositive(input.estimateDuration);
    if (d === null) {
      errors.estimateDuration = 'Duration must be greater than zero.';
    }
  }

  if (input.showTimeCalc) {
    const k = parseNonNeg(input.totalKeystrokes);
    if (k === null || k < 0) {
      errors.totalKeystrokes = 'Total keystrokes must be nonnegative.';
    }
    const s = parseNonNeg(input.timeCalcSpeedKph);
    if (s === null || s < 0) {
      errors.timeCalcSpeedKph = 'Typing speed (KPH) must be nonnegative.';
    } else if (
      s === 0 &&
      k !== null &&
      k > 0
    ) {
      errors.timeCalcSpeedKph =
        'Speed cannot be zero when keystrokes required is positive.';
    }
  }

  if (input.showCompare) {
    for (const [raw, field] of [
      [input.sessionAValue, 'sessionAValue'],
      [input.sessionBValue, 'sessionBValue'],
    ] as const) {
      const v = parseNonNeg(raw);
      if (v === null || v < 0) {
        errors[field] = 'Session speed must be a nonnegative number.';
      }
    }
  }

  if (input.showTarget) {
    const t = parseNonNeg(input.targetKph);
    if (t === null || t < 0) {
      errors.targetKph = 'Target KPH must be nonnegative.';
    }
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

/**
 * Apply an edit to one speed field: set source, keep raw for that field,
 * sync the other two from conversion.
 */
export function applySpeedEdit(
  input: KeystrokesPerHourInput,
  field: SourceUnit,
  raw: string
): KeystrokesPerHourInput {
  const next: KeystrokesPerHourInput = {
    ...input,
    source: field,
    [field]: raw,
  };

  const c = parseNonNeg(input.keystrokesPerWord);
  const v = parseNonNeg(raw);
  if (c === null || c <= 0 || v === null || v < 0) {
    return next;
  }

  try {
    const speed = convertTypingSpeed(v, field, c);
    const synced = syncFieldsFromSpeed(speed, field, raw);
    return { ...next, ...synced };
  } catch {
    return next;
  }
}

/** Recalculate all three when conversion factor changes. */
export function applyFactorChange(
  input: KeystrokesPerHourInput,
  factorRaw: string
): KeystrokesPerHourInput {
  const next = { ...input, keystrokesPerWord: factorRaw };
  const c = parseNonNeg(factorRaw);
  const v = parseNonNeg(input[input.source]);
  if (c === null || c <= 0 || v === null || v < 0) return next;
  try {
    const speed = convertTypingSpeed(v, input.source, c);
    const synced = syncFieldsFromSpeed(speed, input.source, input[input.source]);
    return { ...next, ...synced };
  } catch {
    return next;
  }
}

export function evaluateKeystrokesPerHour(input: KeystrokesPerHourInput): {
  errors: KeystrokesPerHourFieldErrors;
  result: KeystrokesPerHourResult | null;
} {
  const { ok, errors } = validateKeystrokesPerHourInputs(input);
  if (!ok) return { errors, result: null };

  const c = parseNonNeg(input.keystrokesPerWord)!;
  const value = parseNonNeg(input[input.source])!;

  const result = computeKeystrokesPerHour({
    source: input.source,
    value,
    keystrokesPerWord: c,
    estimate: input.showEstimator
      ? {
          speedKph: parseNonNeg(input.estimateSpeedKph)!,
          duration: parsePositive(input.estimateDuration)!,
          unit: input.estimateDurationUnit,
        }
      : null,
    timeCalc: input.showTimeCalc
      ? {
          keystrokes: parseNonNeg(input.totalKeystrokes)!,
          speedKph: parseNonNeg(input.timeCalcSpeedKph)!,
        }
      : null,
    compare: input.showCompare
      ? {
          aValue: parseNonNeg(input.sessionAValue)!,
          aUnit: input.sessionAUnit,
          bValue: parseNonNeg(input.sessionBValue)!,
          bUnit: input.sessionBUnit,
        }
      : null,
    targetKph: input.showTarget ? parseNonNeg(input.targetKph) : null,
  });

  return { errors: {}, result };
}
