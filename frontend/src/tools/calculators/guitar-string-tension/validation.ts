import {
  calculateTension,
  frequencyFromMidi,
  midiFromNote,
} from './calculation';
import {
  A4_DEFAULT_HZ,
  type GuitarStringTensionFieldErrors,
  type GuitarStringTensionInput,
  type GuitarStringTensionResult,
} from './types';

function parsePositive(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function evaluateGuitarStringTension(
  input: GuitarStringTensionInput
): {
  errors: GuitarStringTensionFieldErrors;
  result: GuitarStringTensionResult | null;
  derivedFrequencyHz: number | null;
} {
  const errors: GuitarStringTensionFieldErrors = {};

  const scaleLength = parsePositive(input.scaleLength);
  if (scaleLength == null) {
    errors.scaleLength = 'Enter a positive scale length.';
  }

  const a4 = parsePositive(input.a4Hz) ?? A4_DEFAULT_HZ;
  if (parsePositive(input.a4Hz) == null && input.a4Hz.trim()) {
    errors.a4Hz = 'A4 reference must be a positive frequency.';
  }

  let frequencyHz: number | null = null;
  if (input.frequencyMode === 'pitch') {
    try {
      frequencyHz = frequencyFromMidi(
        midiFromNote(input.note, input.octave),
        a4
      );
    } catch {
      errors.form = 'Select a valid pitch.';
    }
  } else {
    frequencyHz = parsePositive(input.frequencyHz);
    if (frequencyHz == null) {
      errors.frequencyHz = 'Enter a positive frequency in Hz.';
    }
  }

  const gauge = input.gauge.trim()
    ? parsePositive(input.gauge)
    : null;
  if (input.gauge.trim() && gauge == null) {
    errors.gauge = 'Gauge must be a positive number when provided.';
  }

  const density = input.density.trim()
    ? parsePositive(input.density)
    : null;
  if (input.density.trim() && density == null) {
    errors.density = 'Unit weight must be a positive number when provided.';
  }

  if (
    Object.keys(errors).length > 0 ||
    scaleLength == null ||
    frequencyHz == null
  ) {
    return { errors, result: null, derivedFrequencyHz: frequencyHz };
  }

  try {
    const result = calculateTension(input, {
      scaleLength,
      frequencyHz,
      a4Hz: a4,
      gauge,
      density,
    });
    return { errors, result, derivedFrequencyHz: frequencyHz };
  } catch (e) {
    errors.density =
      e instanceof Error
        ? e.message
        : 'Provide linear mass density or a plain-wire gauge.';
    return { errors, result: null, derivedFrequencyHz: frequencyHz };
  }
}
