import {
  generateStreamingResult,
  getRecommendedVideoBitrate,
  toKbps,
} from './calculation';
import type {
  SbFieldErrors,
  StreamingBitrateInput,
  StreamingBitrateResult,
} from './types';

function parsePositive(
  raw: string,
  label: string,
  errors: SbFieldErrors,
  key: keyof SbFieldErrors,
  opts?: { allowZero?: boolean; max?: number }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    errors[key] = `Please enter a valid ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a number.`;
    return null;
  }
  if (n < 0) {
    errors[key] = `${label} cannot be negative.`;
    return null;
  }
  if (!opts?.allowZero && !(n > 0)) {
    errors[key] = `${label} must be greater than zero.`;
    return null;
  }
  if (opts?.max != null && n > opts.max) {
    errors[key] = `${label} is too large.`;
    return null;
  }
  return n;
}

export function evaluateStreamingBitrate(input: StreamingBitrateInput): {
  errors: SbFieldErrors;
  result: StreamingBitrateResult | null;
} {
  const errors: SbFieldErrors = {};

  const videoVal = parsePositive(
    input.videoBitrate,
    'video bitrate',
    errors,
    'videoBitrate',
    { max: 1e9 }
  );

  let audioKbps: number | null = null;
  if (input.audioPreset === 'custom') {
    audioKbps = parsePositive(
      input.customAudioBitrate,
      'audio bitrate',
      errors,
      'audioBitrate',
      { allowZero: true, max: 1e6 }
    );
  } else {
    audioKbps = Number(input.audioPreset);
  }

  let frameRate: number | null = null;
  if (input.frameRatePreset === 'custom') {
    frameRate = parsePositive(
      input.customFrameRate,
      'frame rate',
      errors,
      'frameRate',
      { max: 1000 }
    );
  } else {
    frameRate = Number(input.frameRatePreset);
  }

  const uploadVal = parsePositive(
    input.uploadSpeed,
    'upload speed',
    errors,
    'uploadSpeed',
    { max: 1e9 }
  );

  const overheadPercent = parsePositive(
    input.overheadPercent,
    'network overhead percentage',
    errors,
    'overheadPercent',
    { allowZero: true, max: 100 }
  );

  const safetyFactor = parsePositive(
    input.safetyFactor,
    'safety factor',
    errors,
    'safetyFactor',
    { max: 10 }
  );

  let customWidth: number | undefined;
  let customHeight: number | undefined;
  if (input.resolution === 'custom') {
    const w = parsePositive(
      input.customWidth,
      'custom width',
      errors,
      'customResolution',
      { max: 1e5 }
    );
    const hRaw = input.customHeight.trim().replace(/,/g, '');
    let h: number | null = null;
    if (hRaw === '') {
      errors.customResolution = 'Please enter custom width and height.';
    } else {
      h = Number(hRaw);
      if (!Number.isFinite(h) || !(h > 0)) {
        errors.customResolution = 'Please enter a valid custom height.';
      } else if (h > 1e5) {
        errors.customResolution = 'Custom height is too large.';
      }
    }
    if (w != null && h != null && Number.isFinite(h) && h > 0) {
      customWidth = w;
      customHeight = h;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const videoBitrateKbps = toKbps(videoVal!, input.videoBitrateUnit);
  const uploadSpeedKbps = toKbps(uploadVal!, input.uploadSpeedUnit);

  const result = generateStreamingResult({
    platform: input.platform,
    resolution: input.resolution,
    customWidth,
    customHeight,
    frameRate: frameRate!,
    videoBitrateKbps,
    audioBitrateKbps: audioKbps!,
    uploadSpeedKbps,
    overheadPercent: overheadPercent!,
    safetyFactor: safetyFactor!,
  });

  if (
    !Number.isFinite(result.totalBitrateKbps) ||
    !Number.isFinite(result.requiredUploadKbps) ||
    !Number.isFinite(result.recommendedUploadKbps)
  ) {
    errors.form = 'Unable to calculate with the given values.';
    return { errors, result: null };
  }

  return { errors, result };
}

/** Apply resolution/FPS recommendation into video bitrate field (Kbps). */
export function applyResolutionRecommendation(
  input: StreamingBitrateInput
): StreamingBitrateInput {
  const fps =
    input.frameRatePreset === 'custom'
      ? Number(input.customFrameRate) || 30
      : Number(input.frameRatePreset);
  const rec = getRecommendedVideoBitrate(input.resolution, fps);
  if (rec == null) return input;
  return {
    ...input,
    videoBitrate: String(rec),
    videoBitrateUnit: 'Kbps',
  };
}
