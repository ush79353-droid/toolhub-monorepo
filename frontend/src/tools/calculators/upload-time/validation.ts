import { generateUploadTimeResult } from './calculation';
import type {
  UploadTimeInput,
  UploadTimeResult,
  UtFieldErrors,
} from './types';

function parsePositive(
  raw: string,
  label: string,
  errors: UtFieldErrors,
  key: keyof UtFieldErrors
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
  if (!(n > 0)) {
    errors[key] =
      key === 'uploadSpeed'
        ? 'Upload speed must be greater than zero.'
        : `${label} must be greater than zero.`;
    return null;
  }
  if (n > 1e18) {
    errors[key] = `${label} is too large.`;
    return null;
  }
  return n;
}

export function evaluateUploadTime(input: UploadTimeInput): {
  errors: UtFieldErrors;
  result: UploadTimeResult | null;
} {
  const errors: UtFieldErrors = {};

  const fileSize = parsePositive(
    input.fileSize,
    'file size',
    errors,
    'fileSize'
  );
  const uploadSpeed = parsePositive(
    input.uploadSpeed,
    'upload speed',
    errors,
    'uploadSpeed'
  );

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const result = generateUploadTimeResult({
    fileSize: fileSize!,
    fileSizeUnit: input.fileSizeUnit,
    uploadSpeed: uploadSpeed!,
    uploadSpeedUnit: input.uploadSpeedUnit,
  });

  if (
    !Number.isFinite(result.timeSeconds) ||
    result.timeSeconds < 0 ||
    !Number.isFinite(result.uploadSpeedDecimalMBps)
  ) {
    errors.form = 'Unable to calculate with the given values.';
    return { errors, result: null };
  }

  return { errors, result };
}
