import {
  calculateFromLengthAndPitch,
  calculateFromLengthAndThreads,
  calculateFromLengthAndTpi,
  calculateFromThreadsAndPitch,
  calculateFromThreadsAndTpi,
  calculateFromTpiOnly,
} from './calculation';
import {
  LENGTH_UNITS,
  PITCH_UNITS,
  type LengthUnit,
  type PitchUnit,
  type ThreadPitchField,
  type ThreadPitchFieldErrors,
  type ThreadPitchInput,
  type ThreadPitchResult,
} from './types';

export interface ThreadPitchValidation {
  isValid: boolean;
  errors: ThreadPitchFieldErrors;
  result: ThreadPitchResult | null;
  nextInput: ThreadPitchInput | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

function toInches(value: number, unit: LengthUnit | PitchUnit): number {
  const fromLen = LENGTH_UNITS.find((u) => u.value === unit);
  if (fromLen) return value * fromLen.toInches;
  return value * PITCH_UNITS.find((u) => u.value === unit)!.toInches;
}

function fromInches(inches: number, unit: LengthUnit | PitchUnit): number {
  const fromLen = LENGTH_UNITS.find((u) => u.value === unit);
  if (fromLen) return inches / fromLen.toInches;
  return inches / PITCH_UNITS.find((u) => u.value === unit)!.toInches;
}

function fmt(n: number): string {
  if (!Number.isFinite(n)) return '';
  return String(Math.round(n * 1e6) / 1e6);
}

function applyResult(
  input: ThreadPitchInput,
  result: ThreadPitchResult,
  preserve: ThreadPitchField,
): ThreadPitchInput {
  const next = { ...input };
  if (preserve !== 'length' && Number.isFinite(result.lengthIn)) {
    next.length = fmt(fromInches(result.lengthIn, input.lengthUnit));
  }
  if (preserve !== 'threads' && Number.isFinite(result.threads)) {
    next.threads = fmt(result.threads);
  }
  if (preserve !== 'tpi' && Number.isFinite(result.tpi)) {
    next.tpi = fmt(result.tpi);
  }
  if (preserve !== 'pitch' && Number.isFinite(result.pitchIn)) {
    next.pitch = fmt(fromInches(result.pitchIn, input.pitchUnit));
  }
  // When only TPI/pitch known, clear L/n unless preserved
  if (!Number.isFinite(result.lengthIn) && preserve !== 'length') {
    next.length = '';
  }
  if (!Number.isFinite(result.threads) && preserve !== 'threads') {
    next.threads = '';
  }
  return next;
}

export function validateThreadPitchInput(
  input: ThreadPitchInput,
): ThreadPitchValidation {
  const L = parseNum(input.length);
  const n = parseNum(input.threads);
  const t = parseNum(input.tpi);
  const p = parseNum(input.pitch);
  const edit = input.lastEdited;

  if (L.blank && n.blank && t.blank && p.blank) {
    return { isValid: false, errors: {}, result: null, nextInput: null };
  }

  const errors: ThreadPitchFieldErrors = {};
  if (!L.blank && (L.invalid || !(L.value! > 0))) errors.length = 'Enter a positive length.';
  if (!n.blank && (n.invalid || !(n.value! > 0))) errors.threads = 'Enter a positive thread count.';
  if (!t.blank && (t.invalid || !(t.value! > 0))) errors.tpi = 'Enter a positive TPI.';
  if (!p.blank && (p.invalid || !(p.value! > 0))) errors.pitch = 'Enter a positive pitch.';
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null, nextInput: null };
  }

  try {
    const hasL = !L.blank;
    const hasN = !n.blank;
    const hasT = !t.blank;
    const hasP = !p.blank;
    const lengthIn = hasL ? toInches(L.value!, input.lengthUnit) : 0;
    const pitchIn = hasP ? toInches(p.value!, input.pitchUnit) : 0;

    let result: ThreadPitchResult | null = null;

    // Pair selection driven by last edit + available companions.
    if (edit === 'length' || edit === 'threads') {
      if (hasL && hasN) result = calculateFromLengthAndThreads(lengthIn, n.value!);
      else if (hasL && hasT) result = calculateFromLengthAndTpi(lengthIn, t.value!);
      else if (hasL && hasP) result = calculateFromLengthAndPitch(lengthIn, pitchIn);
      else if (hasN && hasT) result = calculateFromThreadsAndTpi(n.value!, t.value!);
      else if (hasN && hasP) result = calculateFromThreadsAndPitch(n.value!, pitchIn);
    } else if (edit === 'tpi') {
      if (hasL && hasT) result = calculateFromLengthAndTpi(lengthIn, t.value!);
      else if (hasN && hasT) result = calculateFromThreadsAndTpi(n.value!, t.value!);
      else if (hasT) result = calculateFromTpiOnly(t.value!);
    } else if (edit === 'pitch') {
      if (hasL && hasP) result = calculateFromLengthAndPitch(lengthIn, pitchIn);
      else if (hasN && hasP) result = calculateFromThreadsAndPitch(n.value!, pitchIn);
      else if (hasP) result = calculateFromTpiOnly(1 / pitchIn);
    }

    // Fallbacks if edit-driven path missed
    if (!result) {
      if (hasL && hasN) result = calculateFromLengthAndThreads(lengthIn, n.value!);
      else if (hasL && hasT) result = calculateFromLengthAndTpi(lengthIn, t.value!);
      else if (hasL && hasP) result = calculateFromLengthAndPitch(lengthIn, pitchIn);
      else if (hasN && hasT) result = calculateFromThreadsAndTpi(n.value!, t.value!);
      else if (hasN && hasP) result = calculateFromThreadsAndPitch(n.value!, pitchIn);
      else if (hasT) result = calculateFromTpiOnly(t.value!);
      else if (hasP) result = calculateFromTpiOnly(1 / pitchIn);
    }

    if (!result) {
      return { isValid: false, errors: {}, result: null, nextInput: null };
    }

    return {
      isValid: true,
      errors: {},
      result,
      nextInput: applyResult(input, result, edit),
    };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
      nextInput: null,
    };
  }
}
