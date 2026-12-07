import { calculateFromInput, parseSignature } from './calculation';
import {
  BPM_MAX,
  BPM_MIN,
  MEASURES_MAX,
  type MusicDurationFieldErrors,
  type MusicDurationInput,
  type MusicDurationResult,
} from './types';

function parsePositiveNumber(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

function parsePositiveInt(raw: string): number | null {
  const t = raw.trim();
  if (!/^\d+$/.test(t)) return null;
  const n = Number.parseInt(t, 10);
  if (!Number.isInteger(n) || n < 0) return null;
  return n;
}

const ALLOWED_DENOMS = new Set([1, 2, 4, 8, 16, 32]);

export function validateMusicDurationInput(
  input: MusicDurationInput,
): MusicDurationFieldErrors {
  const errors: MusicDurationFieldErrors = {};

  const bpm = parsePositiveNumber(input.bpm);
  if (bpm == null) errors.bpm = 'Enter a tempo in BPM.';
  else if (bpm < BPM_MIN || bpm > BPM_MAX) {
    errors.bpm = `BPM must be between ${BPM_MIN} and ${BPM_MAX}.`;
  }

  const measures = parsePositiveInt(input.measures);
  if (measures == null) {
    errors.measures = 'Enter a whole number of measures (0 or more).';
  } else if (measures > MEASURES_MAX) {
    errors.measures = `Measures must be at most ${MEASURES_MAX}.`;
  }

  if (input.timeSignature === 'custom') {
    const n = parsePositiveInt(input.customNumerator);
    const d = parsePositiveInt(input.customDenominator);
    if (n == null || n < 1 || n > 32) {
      errors.customNumerator = 'Numerator must be an integer from 1 to 32.';
    }
    if (d == null || !ALLOWED_DENOMS.has(d)) {
      errors.customDenominator =
        'Denominator must be 1, 2, 4, 8, 16, or 32.';
    }
  }

  return errors;
}

export function hasMusicDurationErrors(
  errors: MusicDurationFieldErrors,
): boolean {
  return Object.keys(errors).length > 0;
}

export function evaluateMusicDuration(input: MusicDurationInput): {
  errors: MusicDurationFieldErrors;
  result: MusicDurationResult | null;
} {
  const errors = validateMusicDurationInput(input);
  if (hasMusicDurationErrors(errors)) {
    return { errors, result: null };
  }

  const bpm = Number(input.bpm.trim());
  const measures = Number.parseInt(input.measures.trim(), 10);
  const sig = parseSignature(input);

  if (
    !Number.isFinite(sig.numerator) ||
    !Number.isFinite(sig.denominator) ||
    sig.denominator <= 0
  ) {
    return {
      errors: { form: 'Invalid time signature.' },
      result: null,
    };
  }

  try {
    const result = calculateFromInput(input, {
      bpm,
      measures,
      numerator: sig.numerator,
      denominator: sig.denominator,
      label: sig.label,
    });
    return { errors, result };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Calculation failed.',
      },
      result: null,
    };
  }
}
