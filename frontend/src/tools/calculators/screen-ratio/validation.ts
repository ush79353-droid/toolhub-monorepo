import {
  calculateScreenRatio,
  calculateScreenRatioFromDimensions,
  formatDimension,
  resolveRatioParts,
} from './calculation';
import type {
  AspectPresetId,
  DimensionUnit,
  ScreenRatioFieldErrors,
  ScreenRatioInput,
  ScreenRatioResult,
} from './types';
import { ASPECT_PRESETS, DIMENSION_UNITS } from './types';

const MAX_ABS = 1e12;

function parsePositive(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return { value: null, blank: false, invalid: true };
  return { value: n, blank: false, invalid: false };
}

function validateSide(
  parsed: ReturnType<typeof parsePositive>,
  key: 'width' | 'height',
  errors: ScreenRatioFieldErrors
): void {
  const label = key === 'width' ? 'Width' : 'Height';
  if (parsed.blank) {
    errors[key] = `Please enter a valid ${key}.`;
  } else if (parsed.invalid || parsed.value == null) {
    errors[key] = `Please enter a valid ${key}.`;
  } else if (parsed.value <= 0) {
    errors[key] = `${label} must be greater than zero.`;
  } else if (Math.abs(parsed.value) > MAX_ABS) {
    errors[key] = `${label} is too large.`;
  }
}

export function evaluateScreenRatio(input: ScreenRatioInput): {
  errors: ScreenRatioFieldErrors;
  result: ScreenRatioResult | null;
} {
  const errors: ScreenRatioFieldErrors = {};

  if (!ASPECT_PRESETS.some((p) => p.id === input.presetId)) {
    return {
      errors: { form: 'Please select a valid aspect ratio preset.' },
      result: null,
    };
  }
  if (!(DIMENSION_UNITS as readonly string[]).includes(input.unit)) {
    return {
      errors: { form: 'Please select a valid unit.' },
      result: null,
    };
  }

  let customW = 16;
  let customH = 9;
  if (input.presetId === 'custom') {
    const cw = parsePositive(input.customRatioWidth);
    const ch = parsePositive(input.customRatioHeight);
    if (cw.blank || cw.invalid || cw.value == null) {
      errors.customRatioWidth = 'Please enter a valid ratio width.';
    } else if (cw.value <= 0) {
      errors.customRatioWidth = 'Ratio width must be greater than zero.';
    } else {
      customW = cw.value;
    }
    if (ch.blank || ch.invalid || ch.value == null) {
      errors.customRatioHeight = 'Please enter a valid ratio height.';
    } else if (ch.value <= 0) {
      errors.customRatioHeight = 'Ratio height must be greater than zero.';
    } else {
      customH = ch.value;
    }
  }

  const widthParsed = parsePositive(input.width);
  const heightParsed = parsePositive(input.height);
  const bothPresent = !widthParsed.blank && !heightParsed.blank;

  if (bothPresent) {
    validateSide(widthParsed, 'width', errors);
    validateSide(heightParsed, 'height', errors);
  } else if (input.lastEdited === 'width') {
    validateSide(widthParsed, 'width', errors);
  } else {
    validateSide(heightParsed, 'height', errors);
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const parts = resolveRatioParts(
    input.presetId as AspectPresetId,
    customW,
    customH
  );

  try {
    if (bothPresent) {
      return {
        errors,
        result: calculateScreenRatioFromDimensions({
          presetId: input.presetId,
          selectedRatioLabel: parts.ratioLabel,
          selectedClassification: parts.classification,
          ratioWidth: parts.ratioWidth,
          ratioHeight: parts.ratioHeight,
          width: widthParsed.value!,
          height: heightParsed.value!,
          unit: input.unit as DimensionUnit,
        }),
      };
    }

    const seedWidth =
      input.lastEdited === 'width'
        ? widthParsed.value!
        : (widthParsed.value ?? 1);
    const seedHeight =
      input.lastEdited === 'height'
        ? heightParsed.value!
        : (heightParsed.value ?? 1);

    return {
      errors,
      result: calculateScreenRatio({
        presetId: input.presetId,
        ratioWidth: parts.ratioWidth,
        ratioHeight: parts.ratioHeight,
        selectedRatioLabel: parts.ratioLabel,
        selectedClassification: parts.classification,
        width: seedWidth,
        height: seedHeight,
        unit: input.unit as DimensionUnit,
        lastEdited: input.lastEdited,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate screen ratio.' },
      result: null,
    };
  }
}

/**
 * Fill the paired side from the preset when the other side is blank,
 * or when forceFromPreset (preset change) is requested.
 */
export function syncPairedDraft(
  input: ScreenRatioInput,
  options?: { forceFromPreset?: boolean }
): ScreenRatioInput {
  const widthParsed = parsePositive(input.width);
  const heightParsed = parsePositive(input.height);
  const bothPresent = !widthParsed.blank && !heightParsed.blank;

  if (bothPresent && !options?.forceFromPreset) {
    return input;
  }

  const evaluation = evaluateScreenRatio({
    ...input,
    // When forcing from preset with both filled, clear the non-edited side
    // so evaluate uses fill mode.
    ...(options?.forceFromPreset && bothPresent
      ? input.lastEdited === 'width'
        ? { height: '' }
        : { width: '' }
      : {}),
  });

  if (!evaluation.result) return input;
  const { width, height } = evaluation.result;
  if (input.lastEdited === 'width') {
    return { ...input, height: formatDimension(height) };
  }
  return { ...input, width: formatDimension(width) };
}
