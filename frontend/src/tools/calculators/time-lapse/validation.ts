import {
  buildTimeLapseResult,
  resolveFps,
  storageToBytes,
  toSeconds,
} from './calculation';
import {
  FPS_PRESETS,
  type ClipTimeUnit,
  type FpsPresetId,
  type StorageUnit,
  type TimeLapseFieldErrors,
  type TimeLapseInput,
  type TimeLapseResult,
  type TimeUnit,
} from './types';

const CLIP_UNITS = new Set<ClipTimeUnit>(['s', 'min', 'h']);
const REC_UNITS = new Set<TimeUnit>(['s', 'min', 'h', 'd']);
const STORAGE_UNITS = new Set<StorageUnit>(['KB', 'MB', 'GB']);
const FPS_IDS = new Set(FPS_PRESETS.map((p) => p.id));

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || !(n > 0)) return null;
  return n;
}

export function validateTimeLapseInput(
  input: TimeLapseInput,
): TimeLapseFieldErrors {
  const errors: TimeLapseFieldErrors = {};

  if (!CLIP_UNITS.has(input.clipUnit)) errors.form = 'Select a clip time unit.';
  if (!REC_UNITS.has(input.recordingUnit)) {
    errors.form = 'Select a recording time unit.';
  }
  if (!STORAGE_UNITS.has(input.imageUnit)) {
    errors.form = 'Select an image size unit.';
  }
  if (!FPS_IDS.has(input.fpsPreset as FpsPresetId)) {
    errors.form = 'Select a frame rate.';
  }

  if (parsePositive(input.clipLength) == null) {
    errors.clipLength = 'Enter a positive clip length.';
  }
  if (parsePositive(input.recordingTime) == null) {
    errors.recordingTime = 'Enter a positive recording time.';
  }
  if (input.fpsPreset === 'custom') {
    if (parsePositive(input.customFps) == null) {
      errors.customFps = 'Enter a positive FPS value.';
    }
  }
  if (parsePositive(input.imageSize) == null) {
    errors.imageSize = 'Enter a positive image size.';
  }

  return errors;
}

export function evaluateTimeLapse(input: TimeLapseInput): {
  errors: TimeLapseFieldErrors;
  result: TimeLapseResult | null;
} {
  const errors = validateTimeLapseInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const clipVal = parsePositive(input.clipLength)!;
  const recVal = parsePositive(input.recordingTime)!;
  const sizeVal = parsePositive(input.imageSize)!;
  const fps = resolveFps(input.fpsPreset, parsePositive(input.customFps));
  if (fps == null) {
    return { errors: { customFps: 'Enter a positive FPS.' }, result: null };
  }

  const clipSeconds = toSeconds(clipVal, input.clipUnit);
  const recordingSeconds = toSeconds(recVal, input.recordingUnit);
  const imageBytes = storageToBytes(sizeVal, input.imageUnit);

  if (
    !(clipSeconds > 0) ||
    !(recordingSeconds > 0) ||
    !(imageBytes > 0) ||
    !(fps > 0)
  ) {
    return {
      errors: { form: 'Unable to normalize inputs.' },
      result: null,
    };
  }

  // Guard absurd plans
  const roughPhotos = clipSeconds * fps;
  if (roughPhotos > 50_000_000) {
    return {
      errors: { form: 'Photo count is outside a practical planning range.' },
      result: null,
    };
  }

  const result = buildTimeLapseResult({
    clipSeconds,
    recordingSeconds,
    fps,
    imageBytes,
  });

  if (
    !Number.isFinite(result.photoCount) ||
    !Number.isFinite(result.captureIntervalSeconds) ||
    !Number.isFinite(result.memoryBytes)
  ) {
    return {
      errors: { form: 'Calculation produced a non-finite result.' },
      result: null,
    };
  }

  return { errors: {}, result };
}

export function applyTimeLapseEdit(
  prev: TimeLapseInput,
  patch: Partial<TimeLapseInput>,
): TimeLapseInput {
  const next: TimeLapseInput = { ...prev, ...patch };

  if (patch.fpsPreset && patch.fpsPreset !== 'custom') {
    const preset = FPS_PRESETS.find((p) => p.id === patch.fpsPreset);
    if (preset?.value != null) {
      next.customFps = String(preset.value);
    }
  }

  return next;
}
