import {
  convertFileSizeToBytes,
  convertSpeedToBitsPerSecond,
  convertTimeToSeconds,
  generateBandwidthResult,
} from './calculation';
import type {
  BandwidthInput,
  BandwidthResult,
  BwFieldErrors,
} from './types';

function parsePositive(
  raw: string,
  label: string,
  errors: BwFieldErrors,
  key: keyof BwFieldErrors,
  opts?: { allowZero?: boolean }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    errors[key] = `Enter ${label}.`;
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
  if (n > 1e18) {
    errors[key] = `${label} is too large.`;
    return null;
  }
  return n;
}

function parseNonNeg(
  raw: string,
  label: string,
  errors: BwFieldErrors,
  key: keyof BwFieldErrors
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    errors[key] = `${label} must be a non-negative number.`;
    return null;
  }
  if (n > 1e12) {
    errors[key] = `${label} is too large.`;
    return null;
  }
  return n;
}

export function evaluateBandwidth(input: BandwidthInput): {
  errors: BwFieldErrors;
  result: BandwidthResult | null;
} {
  const errors: BwFieldErrors = {};
  const { solveFor } = input;

  let sizeBytes = 0;
  let speedBps = 0;
  let timeSeconds = 0;

  if (solveFor !== 'size') {
    const size = parsePositive(
      input.fileSize,
      'file size',
      errors,
      'fileSize'
    );
    if (size != null) {
      sizeBytes = convertFileSizeToBytes(size, input.fileSizeUnit);
    }
  }

  if (solveFor !== 'speed') {
    const speed = parsePositive(input.speed, 'speed', errors, 'speed');
    if (speed != null) {
      speedBps = convertSpeedToBitsPerSecond(speed, input.speedUnit);
    }
  }

  if (solveFor !== 'time') {
    const hours = parseNonNeg(input.hours, 'hours', errors, 'hours');
    const minutes = parseNonNeg(input.minutes, 'minutes', errors, 'minutes');
    const seconds = parseNonNeg(input.seconds, 'seconds', errors, 'seconds');
    if (hours != null && minutes != null && seconds != null) {
      timeSeconds = convertTimeToSeconds(hours, minutes, seconds);
      if (!(timeSeconds > 0)) {
        errors.time = 'Total time must be greater than zero.';
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  // Fill placeholders for unused dimensions before generate
  if (solveFor === 'size') sizeBytes = 0;
  if (solveFor === 'speed') speedBps = 0;
  if (solveFor === 'time') timeSeconds = 0;

  const result = generateBandwidthResult({
    solveFor,
    sizeBytes,
    speedBps,
    timeSeconds,
    fileSizeUnit: input.fileSizeUnit,
    speedUnit: input.speedUnit,
  });

  if (
    !Number.isFinite(result.timeSeconds) ||
    !Number.isFinite(result.speedBitsPerSec) ||
    !Number.isFinite(result.fileSizeBytes)
  ) {
    errors.form = 'Unable to calculate with the given values.';
    return { errors, result: null };
  }

  return { errors, result };
}
