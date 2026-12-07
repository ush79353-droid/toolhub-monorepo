import {
  buildFilmResult,
  framesFromLengthFt,
  framesFromRuntime,
  getFormat,
  lengthFtFromFrames,
  runtimeFromLengthFt,
  runtimeToSeconds,
  toFeet,
} from './calculation';
import {
  FILM_FORMATS,
  MODE_OPTIONS,
  type CalcMode,
  type FilmFieldErrors,
  type FilmFormatId,
  type FilmInput,
  type FilmResult,
  type LengthUnit,
} from './types';

const MODE_IDS = new Set(MODE_OPTIONS.map((m) => m.id));
const FORMAT_IDS = new Set(FILM_FORMATS.map((f) => f.id));

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

function parseNonNegative(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

export function validateFilmInput(input: FilmInput): FilmFieldErrors {
  const errors: FilmFieldErrors = {};

  if (!MODE_IDS.has(input.mode as CalcMode)) {
    errors.form = 'Select a valid calculation mode.';
  }
  if (!FORMAT_IDS.has(input.formatId as FilmFormatId)) {
    errors.form = 'Select a valid film format.';
  }
  if (input.lengthUnit !== 'ft' && input.lengthUnit !== 'm') {
    errors.lengthUnit = 'Select feet or meters.';
  }

  if (parsePositive(input.fps) == null) {
    errors.fps = 'Enter a positive frame rate (fps).';
  }

  if (input.mode === 'runtime') {
    const h = parseNonNegative(input.hours);
    const m = parseNonNegative(input.minutes);
    const s = parseNonNegative(input.seconds);
    if (h == null) errors.hours = 'Hours must be zero or positive.';
    if (m == null) errors.minutes = 'Minutes must be zero or positive.';
    if (s == null) errors.seconds = 'Seconds must be zero or positive.';
    if (h != null && m != null && s != null) {
      const total = runtimeToSeconds(h, m, s);
      if (!(total > 0)) {
        errors.seconds = 'Total runtime must be greater than zero.';
      }
    }
  } else if (input.mode === 'length') {
    if (parsePositive(input.length) == null) {
      errors.length = 'Enter a positive film length.';
    }
  } else if (parsePositive(input.frames) == null) {
    errors.frames = 'Enter a positive frame count.';
  }

  return errors;
}

export function evaluateFilm(input: FilmInput): {
  errors: FilmFieldErrors;
  result: FilmResult | null;
} {
  const errors = validateFilmInput(input);
  if (
    errors.form ||
    errors.fps ||
    errors.length ||
    errors.frames ||
    errors.hours ||
    errors.minutes ||
    errors.seconds ||
    errors.lengthUnit
  ) {
    return { errors, result: null };
  }

  const format = getFormat(input.formatId as FilmFormatId)!;
  const fps = parsePositive(input.fps)!;
  const fpf = format.framesPerFoot;

  let totalSeconds: number;
  let frames: number;
  let lengthFt: number;

  if (input.mode === 'runtime') {
    totalSeconds = runtimeToSeconds(
      parseNonNegative(input.hours)!,
      parseNonNegative(input.minutes)!,
      parseNonNegative(input.seconds)!,
    );
    frames = framesFromRuntime(totalSeconds, fps);
    lengthFt = lengthFtFromFrames(frames, fpf);
  } else if (input.mode === 'length') {
    lengthFt = toFeet(
      parsePositive(input.length)!,
      input.lengthUnit as LengthUnit,
    );
    frames = framesFromLengthFt(lengthFt, fpf);
    totalSeconds = runtimeFromLengthFt(lengthFt, fps, fpf);
  } else {
    frames = parsePositive(input.frames)!;
    lengthFt = lengthFtFromFrames(frames, fpf);
    totalSeconds = frames / fps;
  }

  return {
    errors,
    result: buildFilmResult({
      formatId: format.id,
      fps,
      totalSeconds,
      frames,
      lengthFt,
    }),
  };
}
