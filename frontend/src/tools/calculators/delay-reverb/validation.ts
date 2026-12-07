import { calculateDelayReverb } from './calculation';
import {
  BPM_MAX,
  BPM_MIN,
  NOTE_LENGTHS,
  PRESETS,
  TIME_SIGNATURES,
  type DelayReverbFieldErrors,
  type DelayReverbInput,
  type DelayReverbResult,
} from './types';

function parsePositiveNumber(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function evaluateDelayReverb(input: DelayReverbInput): {
  errors: DelayReverbFieldErrors;
  result: DelayReverbResult | null;
} {
  const errors: DelayReverbFieldErrors = {};

  const bpm = parsePositiveNumber(input.bpm);
  if (bpm == null) {
    errors.bpm = 'Enter a tempo in BPM.';
  } else if (bpm < BPM_MIN || bpm > BPM_MAX) {
    errors.bpm = `BPM must be between ${BPM_MIN} and ${BPM_MAX}.`;
  }

  if (!TIME_SIGNATURES.some((t) => t.id === input.timeSignature)) {
    errors.form = 'Select a valid time signature.';
  }
  if (!NOTE_LENGTHS.some((n) => n.id === input.noteLength)) {
    errors.form = 'Select a valid note length.';
  }
  if (!PRESETS.some((p) => p.id === input.preset)) {
    errors.form = 'Select a valid preset.';
  }

  let preDelayManualMs = 0;
  if (input.preDelayMode === 'manual') {
    const n = parsePositiveNumber(input.preDelayMs);
    if (n == null || n < 0) {
      errors.preDelayMs = 'Enter a pre-delay time in milliseconds (≥ 0).';
    } else {
      preDelayManualMs = n;
    }
  } else if (!NOTE_LENGTHS.some((n) => n.id === input.preDelayNote)) {
    errors.form = 'Select a valid pre-delay note.';
  }

  let decayManualMs = 0;
  if (input.decayMode === 'manual') {
    const n = parsePositiveNumber(input.decayMs);
    if (n == null || n < 0) {
      errors.decayMs = 'Enter a decay time in milliseconds (≥ 0).';
    } else {
      decayManualMs = n;
    }
  } else if (!NOTE_LENGTHS.some((n) => n.id === input.decayNote)) {
    errors.form = 'Select a valid decay note.';
  }

  if (Object.keys(errors).length > 0 || bpm == null) {
    return { errors, result: null };
  }

  const result = calculateDelayReverb(input, {
    bpm,
    preDelayManualMs,
    decayManualMs,
  });
  return { errors, result };
}
