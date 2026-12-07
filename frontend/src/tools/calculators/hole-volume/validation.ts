import { calculateHoleVolume } from './calculation';
import type {
  HoleVolumeFieldErrors,
  HoleVolumeInput,
  HoleVolumeResult,
} from './types';

export interface HoleVolumeValidation {
  isValid: boolean;
  errors: HoleVolumeFieldErrors;
  result: HoleVolumeResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateHoleVolumeInput(
  input: HoleVolumeInput,
): HoleVolumeValidation {
  const cd = parseNum(input.circDepthCm);
  const cr = parseNum(input.circRadiusCm);
  const cdiam = parseNum(input.circDiameterCm);
  const rd = parseNum(input.rectDepthCm);
  const rl = parseNum(input.rectLengthCm);
  const rw = parseNum(input.rectWidthCm);
  const waste = parseNum(input.wastePct);
  const posts = parseNum(input.postCount);

  const errors: HoleVolumeFieldErrors = {};
  let circRadiusCm: number | null = null;

  if (!cr.blank || !cdiam.blank) {
    if (!cr.blank) {
      if (cr.invalid || cr.value === null || !(cr.value > 0)) {
        errors.circRadiusCm = 'Enter a positive radius.';
      } else circRadiusCm = cr.value;
    } else if (!cdiam.blank) {
      if (cdiam.invalid || cdiam.value === null || !(cdiam.value > 0)) {
        errors.circDiameterCm = 'Enter a positive diameter.';
      } else circRadiusCm = cdiam.value / 2;
    }
    if (
      !cr.blank &&
      !cdiam.blank &&
      cr.value != null &&
      cdiam.value != null &&
      Math.abs(cdiam.value - 2 * cr.value) > 1e-6
    ) {
      errors.circDiameterCm = 'Diameter must equal 2 × radius.';
    }
  }

  if (!cd.blank && (cd.invalid || cd.value === null || !(cd.value > 0))) {
    errors.circDepthCm = 'Enter a positive depth.';
  }
  if (!rd.blank && (rd.invalid || rd.value === null || !(rd.value > 0))) {
    errors.rectDepthCm = 'Enter a positive depth.';
  }
  if (!rl.blank && (rl.invalid || rl.value === null || !(rl.value > 0))) {
    errors.rectLengthCm = 'Enter a positive length.';
  }
  if (!rw.blank && (rw.invalid || rw.value === null || !(rw.value > 0))) {
    errors.rectWidthCm = 'Enter a positive width.';
  }

  let wastePct = 7;
  if (!waste.blank) {
    if (waste.invalid || waste.value === null || waste.value < 0) {
      errors.wastePct = 'Enter a non-negative waste %.';
    } else wastePct = waste.value;
  } else {
    errors.wastePct = 'Enter waste % (Omni sample uses 7).';
  }

  let postCount: number | null = null;
  if (!posts.blank) {
    if (
      posts.invalid ||
      posts.value === null ||
      !(posts.value > 0) ||
      !Number.isInteger(posts.value)
    ) {
      errors.postCount = 'Enter a positive whole number of posts.';
    } else postCount = posts.value;
  }

  const hasCirc = !cd.blank && circRadiusCm != null;
  const hasRect = !rd.blank && !rl.blank && !rw.blank;
  if (!hasCirc && !hasRect) {
    return {
      isValid: false,
      errors: Object.keys(errors).length ? errors : {},
      result: null,
    };
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateHoleVolume({
      circDepthCm: hasCirc ? cd.value : null,
      circRadiusCm: hasCirc ? circRadiusCm : null,
      rectDepthCm: hasRect ? rd.value : null,
      rectLengthCm: hasRect ? rl.value : null,
      rectWidthCm: hasRect ? rw.value : null,
      postShape: input.postShape,
      wastePct,
      postCount,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form:
          err instanceof Error ? err.message : 'Could not calculate hole volume.',
      },
      result: null,
    };
  }
}
