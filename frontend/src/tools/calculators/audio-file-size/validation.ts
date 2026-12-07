import {
  calculatePcmAudioSize,
  durationToSeconds,
} from './calculation';
import type {
  AfsFieldErrors,
  AudioFileSizeInput,
  AudioFileSizeResult,
} from './types';

function parsePositive(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (!/^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function resolveSampleRateHz(input: AudioFileSizeInput): {
  hz: number | null;
  error?: string;
} {
  if (input.sampleRatePreset !== 'custom') {
    return { hz: input.sampleRatePreset };
  }
  const p = parsePositive(input.customSampleRateHz);
  if (p.blank) return { hz: null, error: 'Enter a custom sample rate in Hz.' };
  if (p.invalid || p.value === null || p.value <= 0) {
    return { hz: null, error: 'Sample rate must be a positive number (Hz).' };
  }
  if (p.value > 10_000_000) {
    return { hz: null, error: 'Sample rate is unrealistically large.' };
  }
  return { hz: p.value };
}

export function evaluateAudioFileSize(input: AudioFileSizeInput): {
  errors: AfsFieldErrors;
  result: AudioFileSizeResult | null;
} {
  const errors: AfsFieldErrors = {};

  const dur = parsePositive(input.duration);
  if (dur.blank) {
    errors.duration = 'Enter an audio length greater than zero.';
  } else if (dur.invalid || dur.value === null || dur.value <= 0) {
    errors.duration = 'Duration must be a positive number.';
  } else if (dur.value > 1e9) {
    errors.duration = 'Duration is unrealistically large.';
  }

  const sr = resolveSampleRateHz(input);
  if (sr.error) errors.sampleRate = sr.error;

  if (Object.keys(errors).length > 0 || dur.value == null || sr.hz == null) {
    return { errors, result: null };
  }

  const durationSeconds = durationToSeconds(dur.value, input.durationUnit);
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    errors.duration = 'Duration converts to an invalid number of seconds.';
    return { errors, result: null };
  }

  const result = calculatePcmAudioSize({
    bitDepthOption: input.bitDepth,
    sampleRateHz: sr.hz,
    durationSeconds,
    channels: input.channels,
    unitSystem: input.unitSystem,
  });

  if (
    !Number.isFinite(result.totalBytes) ||
    !Number.isFinite(result.bitRateBps)
  ) {
    errors.form = 'Calculation produced a non-finite result.';
    return { errors, result: null };
  }

  return { errors, result };
}
