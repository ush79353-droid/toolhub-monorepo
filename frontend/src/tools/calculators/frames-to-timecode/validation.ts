import {
  buildFramesToTimecodeResult,
  dfToFrames,
  ndfToFrames,
  resolveFrameRate,
} from './calculation';
import {
  FRAME_RATE_PRESETS,
  MODE_OPTIONS,
  type CalcMode,
  type FramesToTimecodeFieldErrors,
  type FramesToTimecodeInput,
  type FramesToTimecodeResult,
  type TimecodeMode,
} from './types';

const MODE_IDS = new Set(MODE_OPTIONS.map((m) => m.id));
const RATE_IDS = new Set(FRAME_RATE_PRESETS.map((r) => r.id));

function parseNonNegInt(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isInteger(n) || n < 0) return null;
  return n;
}

function parsePositiveNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function validateFramesToTimecodeInput(
  input: FramesToTimecodeInput,
): FramesToTimecodeFieldErrors {
  const errors: FramesToTimecodeFieldErrors = {};

  if (!MODE_IDS.has(input.mode as CalcMode)) {
    errors.form = 'Select a valid calculation mode.';
  }
  if (!RATE_IDS.has(input.rateId)) {
    errors.form = 'Select a valid frame rate.';
  }

  const customFps =
    input.rateId === 'custom' ? parsePositiveNumber(input.customFps) : null;
  if (input.rateId === 'custom' && customFps == null) {
    errors.customFps = 'Enter a positive custom frame rate.';
  }

  const spec = resolveFrameRate(input.rateId, customFps);
  if (input.tcMode === 'df' && spec && !spec.dropFrameAllowed) {
    errors.tcMode =
      'Drop-frame applies only to 29.97 and 59.94 presets.';
  }

  if (input.mode === 'frames-to-tc') {
    if (parseNonNegInt(input.frames) == null) {
      errors.frames = 'Enter a whole number of frames (≥ 0).';
    }
  } else {
    const h = parseNonNegInt(input.hours);
    const m = parseNonNegInt(input.minutes);
    const s = parseNonNegInt(input.seconds);
    const f = parseNonNegInt(input.tcFrames);
    if (h == null) errors.hours = 'Hours must be a whole number ≥ 0.';
    if (m == null || (m != null && m >= 60)) {
      errors.minutes = 'Minutes must be 0–59.';
    }
    if (s == null || (s != null && s >= 60)) {
      errors.seconds = 'Seconds must be 0–59.';
    }
    if (f == null) {
      errors.tcFrames = 'Frames must be a whole number ≥ 0.';
    } else if (spec && f >= spec.nominal) {
      errors.tcFrames = `Frames must be 0–${spec.nominal - 1} for this rate.`;
    }
  }

  return errors;
}

export function evaluateFramesToTimecode(input: FramesToTimecodeInput): {
  errors: FramesToTimecodeFieldErrors;
  result: FramesToTimecodeResult | null;
} {
  const errors = validateFramesToTimecodeInput(input);
  if (
    errors.form ||
    errors.frames ||
    errors.customFps ||
    errors.hours ||
    errors.minutes ||
    errors.seconds ||
    errors.tcFrames ||
    errors.tcMode
  ) {
    return { errors, result: null };
  }

  const customFps =
    input.rateId === 'custom' ? parsePositiveNumber(input.customFps) : null;
  const spec = resolveFrameRate(input.rateId, customFps)!;
  const tcMode: TimecodeMode =
    input.tcMode === 'df' && spec.dropFrameAllowed ? 'df' : 'ndf';

  let frames: number;

  if (input.mode === 'frames-to-tc') {
    frames = parseNonNegInt(input.frames)!;
  } else {
    const h = parseNonNegInt(input.hours)!;
    const m = parseNonNegInt(input.minutes)!;
    const s = parseNonNegInt(input.seconds)!;
    const f = parseNonNegInt(input.tcFrames)!;
    if (tcMode === 'df') {
      frames = dfToFrames(h, m, s, f, spec.nominal as 30 | 60);
    } else {
      frames = ndfToFrames(h, m, s, f, spec.nominal);
    }
    if (!Number.isFinite(frames) || frames < 0) {
      return {
        errors: {
          tcFrames:
            'Invalid timecode for the selected rate / DF rules (skipped labels).',
        },
        result: null,
      };
    }
  }

  return {
    errors,
    result: buildFramesToTimecodeResult({ frames, spec, tcMode }),
  };
}
