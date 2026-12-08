import {
  buildResolutionScaleResult,
  factorFromPercent,
  formatNumberForInput,
  heightFromWidthPreserve,
  resolvePreset,
  roundPixelDimension,
  scaleByPercent,
  scaleDimension,
  widthFromHeightPreserve,
} from './calculation';
import {
  RESOLUTION_PRESETS,
  SCALE_PRESETS,
  type ResolutionPresetId,
  type ResolutionScaleFieldErrors,
  type ResolutionScaleInput,
  type ResolutionScaleResult,
  type ScaleMethod,
  type ScalePresetId,
  type TargetDrive,
} from './types';

const PRESET_IDS = new Set(RESOLUTION_PRESETS.map((p) => p.id));
const SCALE_PRESET_IDS = new Set(SCALE_PRESETS.map((p) => p.id));
const METHODS = new Set<ScaleMethod>([
  'percentage',
  'multiplier',
  'target',
  'custom',
]);
const DRIVES = new Set<TargetDrive>(['both', 'width', 'height']);

const MAX_SIDE = 100_000_000;

function parsePositiveInt(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isSafeInteger(n) || n <= 0 || n > MAX_SIDE) return null;
  return n;
}

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0 || n > MAX_SIDE) return null;
  return n;
}

export function validateResolutionScaleInput(
  input: ResolutionScaleInput,
): ResolutionScaleFieldErrors {
  const errors: ResolutionScaleFieldErrors = {};

  if (!PRESET_IDS.has(input.resolutionPreset as ResolutionPresetId)) {
    errors.form = 'Select a valid resolution preset.';
  }
  if (!METHODS.has(input.method)) {
    errors.form = 'Select a valid scaling method.';
  }
  if (!SCALE_PRESET_IDS.has(input.scalePreset as ScalePresetId)) {
    errors.form = 'Select a valid scale preset.';
  }
  if (!DRIVES.has(input.targetDrive)) {
    errors.form = 'Select a valid target drive.';
  }

  if (parsePositiveInt(input.originalWidth) == null) {
    errors.originalWidth = 'Enter a positive whole-number width in pixels.';
  }
  if (parsePositiveInt(input.originalHeight) == null) {
    errors.originalHeight = 'Enter a positive whole-number height in pixels.';
  }

  if (input.method === 'percentage') {
    if (parsePositive(input.uniformPercent) == null) {
      errors.uniformPercent = 'Enter a positive scaling percentage.';
    }
  } else if (input.method === 'multiplier') {
    if (parsePositive(input.scaleFactor) == null) {
      errors.scaleFactor = 'Enter a positive scale factor (e.g. 1.5).';
    }
  } else if (input.method === 'target') {
    if (input.maintainAspect) {
      if (input.targetDrive === 'height') {
        if (parsePositiveInt(input.targetHeight) == null) {
          errors.targetHeight = 'Enter a positive target height.';
        }
      } else if (parsePositiveInt(input.targetWidth) == null) {
        errors.targetWidth = 'Enter a positive target width.';
      }
      if (input.targetDrive === 'both') {
        if (parsePositiveInt(input.targetHeight) == null) {
          // width already checked; height optional if preserve from width
        }
      }
    } else {
      if (parsePositiveInt(input.targetWidth) == null) {
        errors.targetWidth = 'Enter a positive target width.';
      }
      if (parsePositiveInt(input.targetHeight) == null) {
        errors.targetHeight = 'Enter a positive target height.';
      }
    }
  } else {
    // custom
    if (parsePositive(input.horizontalPercent) == null) {
      errors.horizontalPercent = 'Enter a positive horizontal scale %.';
    }
    if (input.maintainAspect) {
      // vertical follows horizontal
    } else if (parsePositive(input.verticalPercent) == null) {
      errors.verticalPercent = 'Enter a positive vertical scale %.';
    }
  }

  return errors;
}

function resolveScaledExact(
  input: ResolutionScaleInput,
  w1: number,
  h1: number,
): { w2: number; h2: number } | null {
  if (input.method === 'percentage') {
    const p = parsePositive(input.uniformPercent);
    if (p == null) return null;
    return {
      w2: scaleByPercent(w1, p),
      h2: scaleByPercent(h1, p),
    };
  }

  if (input.method === 'multiplier') {
    const s = parsePositive(input.scaleFactor);
    if (s == null) return null;
    return {
      w2: scaleDimension(w1, s),
      h2: scaleDimension(h1, s),
    };
  }

  if (input.method === 'target') {
    if (input.maintainAspect) {
      if (input.targetDrive === 'height') {
        const h2 = parsePositiveInt(input.targetHeight);
        if (h2 == null) return null;
        return { w2: widthFromHeightPreserve(h2, w1, h1), h2 };
      }
      const w2 = parsePositiveInt(input.targetWidth);
      if (w2 == null) return null;
      return { w2, h2: heightFromWidthPreserve(w2, w1, h1) };
    }
    const w2 = parsePositiveInt(input.targetWidth);
    const h2 = parsePositiveInt(input.targetHeight);
    if (w2 == null || h2 == null) return null;
    return { w2, h2 };
  }

  // custom independent %
  const px = parsePositive(input.horizontalPercent);
  if (px == null) return null;
  if (input.maintainAspect) {
    const s = factorFromPercent(px);
    return {
      w2: scaleDimension(w1, s),
      h2: scaleDimension(h1, s),
    };
  }
  const py = parsePositive(input.verticalPercent);
  if (py == null) return null;
  return {
    w2: scaleByPercent(w1, px),
    h2: scaleByPercent(h1, py),
  };
}

export function evaluateResolutionScale(input: ResolutionScaleInput): {
  errors: ResolutionScaleFieldErrors;
  result: ResolutionScaleResult | null;
} {
  const errors = validateResolutionScaleInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const w1 = parsePositiveInt(input.originalWidth);
  const h1 = parsePositiveInt(input.originalHeight);
  if (w1 == null || h1 == null) {
    return {
      errors: { form: 'Enter valid original dimensions.' },
      result: null,
    };
  }

  const scaled = resolveScaledExact(input, w1, h1);
  if (
    !scaled ||
    !(scaled.w2 > 0) ||
    !(scaled.h2 > 0) ||
    !Number.isFinite(scaled.w2) ||
    !Number.isFinite(scaled.h2)
  ) {
    return {
      errors: { form: 'Unable to compute scaled dimensions.' },
      result: null,
    };
  }

  // Guard absurd outputs after rounding
  const rw = roundPixelDimension(scaled.w2);
  const rh = roundPixelDimension(scaled.h2);
  if (!(rw > 0) || !(rh > 0) || rw > MAX_SIDE || rh > MAX_SIDE) {
    return {
      errors: { form: 'Scaled dimensions are out of supported range.' },
      result: null,
    };
  }

  const result = buildResolutionScaleResult({
    w1,
    h1,
    w2Exact: scaled.w2,
    h2Exact: scaled.h2,
    method: input.method,
  });

  if (
    !Number.isFinite(result.scaledPixels) ||
    !Number.isFinite(result.horizontalFactor)
  ) {
    return {
      errors: { form: 'Calculation produced a non-finite result.' },
      result: null,
    };
  }

  return { errors: {}, result };
}

export function applyResolutionScaleEdit(
  prev: ResolutionScaleInput,
  patch: Partial<ResolutionScaleInput>,
): ResolutionScaleInput {
  const next: ResolutionScaleInput = { ...prev, ...patch };

  if (patch.resolutionPreset && patch.resolutionPreset !== 'custom') {
    const preset = resolvePreset(patch.resolutionPreset);
    if (preset) {
      next.originalWidth = String(preset.widthPx);
      next.originalHeight = String(preset.heightPx);
    }
  }

  if (
    (patch.originalWidth != null || patch.originalHeight != null) &&
    patch.resolutionPreset == null
  ) {
    next.resolutionPreset = 'custom';
  }

  if (patch.scalePreset && patch.scalePreset !== 'custom') {
    const sp = SCALE_PRESETS.find((p) => p.id === patch.scalePreset);
    if (sp?.percent != null) {
      next.uniformPercent = String(sp.percent);
      next.scaleFactor = formatNumberForInput(sp.percent / 100);
      next.horizontalPercent = String(sp.percent);
      next.verticalPercent = String(sp.percent);
    }
  }

  if (
    patch.uniformPercent != null &&
    patch.scalePreset == null &&
    next.method === 'percentage'
  ) {
    next.scalePreset = 'custom';
    const p = parsePositive(next.uniformPercent);
    if (p != null) {
      next.scaleFactor = formatNumberForInput(p / 100);
      next.horizontalPercent = formatNumberForInput(p);
      next.verticalPercent = formatNumberForInput(p);
    }
  }

  if (patch.scaleFactor != null && next.method === 'multiplier') {
    const s = parsePositive(next.scaleFactor);
    if (s != null) {
      next.uniformPercent = formatNumberForInput(s * 100);
      next.horizontalPercent = formatNumberForInput(s * 100);
      next.verticalPercent = formatNumberForInput(s * 100);
      next.scalePreset = 'custom';
    }
  }

  // Sync target fields from live scale when driving percentage/multiplier
  if (
    next.method === 'percentage' ||
    next.method === 'multiplier' ||
    next.method === 'custom'
  ) {
    const w1 = parsePositiveInt(next.originalWidth);
    const h1 = parsePositiveInt(next.originalHeight);
    if (w1 != null && h1 != null) {
      const scaled = resolveScaledExact(next, w1, h1);
      if (scaled) {
        next.targetWidth = String(roundPixelDimension(scaled.w2));
        next.targetHeight = String(roundPixelDimension(scaled.h2));
      }
    }
  }

  // Aspect lock: when target width/height changes with maintainAspect
  if (
    next.method === 'target' &&
    next.maintainAspect &&
    (patch.targetWidth != null ||
      patch.targetHeight != null ||
      patch.targetDrive != null ||
      patch.maintainAspect != null)
  ) {
    const w1 = parsePositiveInt(next.originalWidth);
    const h1 = parsePositiveInt(next.originalHeight);
    if (w1 != null && h1 != null) {
      if (next.targetDrive === 'height') {
        const h2 = parsePositiveInt(next.targetHeight);
        if (h2 != null) {
          next.targetWidth = String(
            roundPixelDimension(widthFromHeightPreserve(h2, w1, h1)),
          );
        }
      } else {
        const w2 = parsePositiveInt(next.targetWidth);
        if (w2 != null) {
          next.targetHeight = String(
            roundPixelDimension(heightFromWidthPreserve(w2, w1, h1)),
          );
        }
      }
    }
  }

  // Custom + maintainAspect: mirror horizontal % to vertical
  if (
    next.method === 'custom' &&
    next.maintainAspect &&
    patch.horizontalPercent != null
  ) {
    next.verticalPercent = next.horizontalPercent;
  }

  return next;
}
