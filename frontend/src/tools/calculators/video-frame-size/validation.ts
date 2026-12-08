import {
  buildVideoFrameSizeResult,
  durationFromHms,
  resolveColorDepth,
  resolveFps,
} from './calculation';
import {
  COLOR_DEPTH_OPTIONS,
  FPS_PRESETS,
  type ColorDepthId,
  type FpsPresetId,
  type FrameSizeUnit,
  type TotalSizeUnit,
  type VideoFrameSizeFieldErrors,
  type VideoFrameSizeInput,
  type VideoFrameSizeResult,
} from './types';

const DEPTH_IDS = new Set(COLOR_DEPTH_OPTIONS.map((o) => o.id));
const FPS_IDS = new Set(FPS_PRESETS.map((p) => p.id));
const FRAME_UNITS = new Set<FrameSizeUnit>(['KB', 'KiB', 'MB', 'MiB']);
const TOTAL_UNITS = new Set<TotalSizeUnit>(['MB', 'MiB', 'GB', 'GiB']);

function parsePositiveInt(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || !(n > 0) || !Number.isInteger(n)) return null;
  return n;
}

function parseNonNegInt(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || !(n > 0)) return null;
  return n;
}

export function validateVideoFrameSizeInput(
  input: VideoFrameSizeInput,
): VideoFrameSizeFieldErrors {
  const errors: VideoFrameSizeFieldErrors = {};

  if (!DEPTH_IDS.has(input.colorDepth as ColorDepthId)) {
    errors.form = 'Select a color depth.';
  }
  if (!FPS_IDS.has(input.fpsPreset as FpsPresetId)) {
    errors.form = 'Select a frame rate.';
  }
  if (!FRAME_UNITS.has(input.frameSizeUnit)) {
    errors.form = 'Select a frame size unit.';
  }
  if (!TOTAL_UNITS.has(input.totalSizeUnit)) {
    errors.form = 'Select a total size unit.';
  }

  if (parsePositiveInt(input.width) == null) {
    errors.width = 'Enter a positive whole-number width in pixels.';
  }
  if (parsePositiveInt(input.height) == null) {
    errors.height = 'Enter a positive whole-number height in pixels.';
  }

  const h = parseNonNegInt(input.hours);
  const m = parseNonNegInt(input.minutes);
  const s = parseNonNegInt(input.seconds);
  if (h == null) errors.hours = 'Enter hours ≥ 0.';
  if (m == null || m >= 60) errors.minutes = 'Enter minutes 0–59.';
  if (s == null || s >= 60) errors.seconds = 'Enter seconds 0–59.';

  if (input.fpsPreset === 'custom' && parsePositive(input.customFps) == null) {
    errors.customFps = 'Enter a positive FPS.';
  }

  return errors;
}

export function evaluateVideoFrameSize(input: VideoFrameSizeInput): {
  errors: VideoFrameSizeFieldErrors;
  result: VideoFrameSizeResult | null;
} {
  const errors = validateVideoFrameSizeInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const width = parsePositiveInt(input.width)!;
  const height = parsePositiveInt(input.height)!;
  const colorDepth = resolveColorDepth(input.colorDepth);
  if (colorDepth == null) {
    return { errors: { form: 'Invalid color depth.' }, result: null };
  }

  const hours = parseNonNegInt(input.hours)!;
  const minutes = parseNonNegInt(input.minutes)!;
  const seconds = parseNonNegInt(input.seconds)!;
  const durationSeconds = durationFromHms(hours, minutes, seconds);
  if (!(durationSeconds > 0)) {
    return {
      errors: { form: 'Duration must be greater than zero.' },
      result: null,
    };
  }

  const fps = resolveFps(input.fpsPreset, parsePositive(input.customFps));
  if (fps == null || !(fps > 0) || fps > 1000) {
    return { errors: { customFps: 'Enter a practical FPS.' }, result: null };
  }

  if (width > 100_000 || height > 100_000) {
    return {
      errors: { form: 'Resolution is outside a practical planning range.' },
      result: null,
    };
  }

  const result = buildVideoFrameSizeResult({
    width,
    height,
    colorDepth,
    fps,
    durationSeconds,
    frameSizeUnit: input.frameSizeUnit,
    totalSizeUnit: input.totalSizeUnit,
  });

  if (
    !Number.isFinite(result.frameBytes) ||
    !Number.isFinite(result.totalBytes)
  ) {
    return {
      errors: { form: 'Calculation produced a non-finite result.' },
      result: null,
    };
  }

  return { errors: {}, result };
}

export function applyVideoFrameSizeEdit(
  prev: VideoFrameSizeInput,
  patch: Partial<VideoFrameSizeInput>,
): VideoFrameSizeInput {
  const next = { ...prev, ...patch };
  if (patch.fpsPreset && patch.fpsPreset !== 'custom') {
    const preset = FPS_PRESETS.find((p) => p.id === patch.fpsPreset);
    if (preset?.value != null) next.customFps = String(preset.value);
  }
  return next;
}
