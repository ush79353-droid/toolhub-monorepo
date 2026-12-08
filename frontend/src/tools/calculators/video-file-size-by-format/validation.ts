import {
  buildVideoFileSizeByFormatResult,
  durationFromHms,
  getFormatProfile,
  resolveFps,
} from './calculation';
import {
  FORMAT_PROFILES,
  FPS_PRESETS,
  type FormatProfileId,
  type FpsPresetId,
  type VideoFileSizeByFormatFieldErrors,
  type VideoFileSizeByFormatInput,
  type VideoFileSizeByFormatResult,
} from './types';

const FORMAT_IDS = new Set(FORMAT_PROFILES.map((p) => p.id));
const FPS_IDS = new Set(FPS_PRESETS.map((p) => p.id));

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

export function validateVideoFileSizeByFormatInput(
  input: VideoFileSizeByFormatInput,
): VideoFileSizeByFormatFieldErrors {
  const errors: VideoFileSizeByFormatFieldErrors = {};

  if (!FORMAT_IDS.has(input.formatId as FormatProfileId)) {
    errors.form = 'Select a supported format profile.';
  }
  if (!FPS_IDS.has(input.fpsPreset as FpsPresetId)) {
    errors.form = 'Select a frame rate.';
  }

  const h = parseNonNegInt(input.hours);
  const m = parseNonNegInt(input.minutes);
  const s = parseNonNegInt(input.seconds);
  if (h == null) errors.hours = 'Enter hours as a whole number ≥ 0.';
  if (m == null || m >= 60) {
    errors.minutes = 'Enter minutes 0–59.';
  }
  if (s == null || s >= 60) {
    errors.seconds = 'Enter seconds 0–59.';
  }

  if (input.fpsPreset === 'custom' && parsePositive(input.customFps) == null) {
    errors.customFps = 'Enter a positive FPS.';
  }

  return errors;
}

export function evaluateVideoFileSizeByFormat(
  input: VideoFileSizeByFormatInput,
): {
  errors: VideoFileSizeByFormatFieldErrors;
  result: VideoFileSizeByFormatResult | null;
} {
  const errors = validateVideoFileSizeByFormatInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const profile = getFormatProfile(input.formatId);
  if (!profile) {
    return { errors: { form: 'Unknown format profile.' }, result: null };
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
    return {
      errors: { customFps: 'Enter a practical FPS (greater than 0).' },
      result: null,
    };
  }

  if (durationSeconds > 3600 * 24 * 7) {
    return {
      errors: { form: 'Duration is outside a practical planning range.' },
      result: null,
    };
  }

  const result = buildVideoFileSizeByFormatResult({
    profile,
    durationSeconds,
    fps,
  });

  if (
    !Number.isFinite(result.estimatedBytes) ||
    !(result.estimatedBytes >= 0)
  ) {
    return {
      errors: { form: 'Estimation produced a non-finite size.' },
      result: null,
    };
  }

  return { errors: {}, result };
}

export function applyVideoFileSizeByFormatEdit(
  prev: VideoFileSizeByFormatInput,
  patch: Partial<VideoFileSizeByFormatInput>,
): VideoFileSizeByFormatInput {
  const next = { ...prev, ...patch };
  if (patch.fpsPreset && patch.fpsPreset !== 'custom') {
    const preset = FPS_PRESETS.find((p) => p.id === patch.fpsPreset);
    if (preset?.value != null) next.customFps = String(preset.value);
  }
  return next;
}
