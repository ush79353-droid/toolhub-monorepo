import {
  buildTimecodeToFramesResult,
  resolveFrameRate,
} from './calculation';
import {
  FRAME_RATE_PRESETS,
  type TimecodeMode,
  type TimecodeToFramesFieldErrors,
  type TimecodeToFramesInput,
  type TimecodeToFramesResult,
} from './types';

const RATE_IDS = new Set(FRAME_RATE_PRESETS.map((p) => p.id));
const TC_MODES = new Set<TimecodeMode>(['ndf', 'df']);

function parseNonNegInt(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isSafeInteger(n) || n < 0) return null;
  return n;
}

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || !(n > 0)) return null;
  return n;
}

export function validateTimecodeToFramesInput(
  input: TimecodeToFramesInput,
): TimecodeToFramesFieldErrors {
  const errors: TimecodeToFramesFieldErrors = {};

  if (!RATE_IDS.has(input.rateId)) {
    errors.form = 'Select a valid frame rate.';
  }
  if (!TC_MODES.has(input.tcMode)) {
    errors.form = 'Select NDF or DF.';
  }

  if (input.rateId === 'custom') {
    if (parsePositive(input.customFps) == null) {
      errors.customFps = 'Enter a positive frame rate (fps).';
    }
  }

  const hours = parseNonNegInt(input.hours);
  const minutes = parseNonNegInt(input.minutes);
  const seconds = parseNonNegInt(input.seconds);
  const frames = parseNonNegInt(input.frames);

  if (hours == null) errors.hours = 'Enter nonnegative whole hours.';
  if (minutes == null) {
    errors.minutes = 'Enter whole minutes (0–59).';
  } else if (minutes >= 60) {
    errors.minutes = 'Minutes must be between 0 and 59.';
  }
  if (seconds == null) {
    errors.seconds = 'Enter whole seconds (0–59).';
  } else if (seconds >= 60) {
    errors.seconds = 'Seconds must be between 0 and 59.';
  }
  if (frames == null) {
    errors.frames = 'Enter a nonnegative whole frame count.';
  }

  const spec = resolveFrameRate(
    input.rateId,
    parsePositive(input.customFps),
  );
  if (spec && frames != null && frames >= spec.nominal) {
    errors.frames = `Frames must be 0–${spec.nominal - 1} at ${spec.label}.`;
  }

  if (
    input.tcMode === 'df' &&
    spec &&
    !spec.dropFrameAllowed
  ) {
    errors.form =
      'Drop-frame applies only to 29.97 / 59.94 family rates.';
  }

  return errors;
}

export function evaluateTimecodeToFrames(input: TimecodeToFramesInput): {
  errors: TimecodeToFramesFieldErrors;
  result: TimecodeToFramesResult | null;
} {
  const errors = validateTimecodeToFramesInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const spec = resolveFrameRate(
    input.rateId,
    parsePositive(input.customFps),
  );
  if (!spec) {
    return {
      errors: { form: 'Unable to resolve frame rate.' },
      result: null,
    };
  }

  const hours = parseNonNegInt(input.hours)!;
  const minutes = parseNonNegInt(input.minutes)!;
  const seconds = parseNonNegInt(input.seconds)!;
  const frames = parseNonNegInt(input.frames)!;

  const result = buildTimecodeToFramesResult({
    hours,
    minutes,
    seconds,
    tcFrames: frames,
    spec,
    tcMode: input.tcMode,
  });

  if (!result) {
    return {
      errors: {
        form:
          input.tcMode === 'df'
            ? 'Invalid drop-frame label (skipped DF numbers).'
            : 'Unable to convert this timecode.',
      },
      result: null,
    };
  }

  return { errors: {}, result };
}

export function applyTimecodeToFramesEdit(
  prev: TimecodeToFramesInput,
  patch: Partial<TimecodeToFramesInput>,
): TimecodeToFramesInput {
  const next: TimecodeToFramesInput = { ...prev, ...patch };

  if (patch.rateId && patch.rateId !== 'custom') {
    const preset = FRAME_RATE_PRESETS.find((p) => p.id === patch.rateId);
    if (preset) {
      next.customFps = String(preset.num / preset.den);
    }
    if (!preset?.dropFrameAllowed) {
      next.tcMode = 'ndf';
    }
  }

  return next;
}
