import {
  buildAspectRatioFromPixels,
  buildScreenDimensions,
} from './calculation';
import {
  MAX_DIMENSION,
  MODE_OPTIONS,
  type AspectMode,
  type AspectRatioFieldErrors,
  type AspectRatioInput,
  type AspectRatioResult,
  type KnownDimension,
} from './types';

const MODE_IDS = new Set(MODE_OPTIONS.map((m) => m.id));

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function validateAspectRatioInput(
  input: AspectRatioInput,
): AspectRatioFieldErrors {
  const errors: AspectRatioFieldErrors = {};

  if (!MODE_IDS.has(input.mode as AspectMode)) {
    errors.form = 'Select a valid calculation mode.';
  }

  if (input.mode === 'aspect-ratio') {
    const w = parsePositive(input.pixelWidth);
    const h = parsePositive(input.pixelHeight);
    if (w == null) {
      errors.pixelWidth = 'Enter a width greater than zero.';
    } else if (w > MAX_DIMENSION) {
      errors.pixelWidth = `Width must be ≤ ${MAX_DIMENSION.toLocaleString()}.`;
    }
    if (h == null) {
      errors.pixelHeight = 'Enter a height greater than zero.';
    } else if (h > MAX_DIMENSION) {
      errors.pixelHeight = `Height must be ≤ ${MAX_DIMENSION.toLocaleString()}.`;
    }
  } else {
    const rw = parsePositive(input.ratioWidth);
    const rh = parsePositive(input.ratioHeight);
    if (rw == null) {
      errors.ratioWidth = 'Enter a positive aspect-ratio width.';
    }
    if (rh == null) {
      errors.ratioHeight = 'Enter a positive aspect-ratio height.';
    }
    const known = parsePositive(input.knownValue);
    if (known == null) {
      errors.knownValue = 'Enter a known dimension greater than zero.';
    } else if (known > MAX_DIMENSION) {
      errors.knownValue = `Dimension must be ≤ ${MAX_DIMENSION.toLocaleString()}.`;
    }
    if (input.knownSide !== 'width' && input.knownSide !== 'height') {
      errors.form = 'Select whether width or height is known.';
    }
  }

  return errors;
}

export function evaluateAspectRatio(input: AspectRatioInput): {
  errors: AspectRatioFieldErrors;
  result: AspectRatioResult | null;
} {
  const errors = validateAspectRatioInput(input);
  if (
    errors.form ||
    errors.pixelWidth ||
    errors.pixelHeight ||
    errors.ratioWidth ||
    errors.ratioHeight ||
    errors.knownValue
  ) {
    return { errors, result: null };
  }

  if (input.mode === 'aspect-ratio') {
    const width = parsePositive(input.pixelWidth)!;
    const height = parsePositive(input.pixelHeight)!;
    return {
      errors,
      result: buildAspectRatioFromPixels(width, height),
    };
  }

  const ratioWidth = parsePositive(input.ratioWidth)!;
  const ratioHeight = parsePositive(input.ratioHeight)!;
  const knownValue = parsePositive(input.knownValue)!;
  const knownSide = input.knownSide as KnownDimension;

  return {
    errors,
    result: buildScreenDimensions({
      ratioWidth,
      ratioHeight,
      knownSide,
      knownValue,
    }),
  };
}
