import {
  calculateCssAspectRatio,
  resolveRatioParts,
} from './calculation';
import type {
  AspectPresetId,
  CssAspectRatioFieldErrors,
  CssAspectRatioInput,
  CssAspectRatioResult,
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

export function evaluateCssAspectRatio(
  input: CssAspectRatioInput
): {
  errors: CssAspectRatioFieldErrors;
  result: CssAspectRatioResult | null;
} {
  const errors: CssAspectRatioFieldErrors = {};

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

  if (input.lastEdited === 'width') {
    if (widthParsed.blank) {
      errors.width = 'Please enter a valid width.';
    } else if (widthParsed.invalid || widthParsed.value == null) {
      errors.width = 'Please enter a valid width.';
    } else if (widthParsed.value <= 0) {
      errors.width = 'Width must be greater than zero.';
    } else if (Math.abs(widthParsed.value) > MAX_ABS) {
      errors.width = 'Width is too large.';
    }
  } else {
    if (heightParsed.blank) {
      errors.height = 'Please enter a valid height.';
    } else if (heightParsed.invalid || heightParsed.value == null) {
      errors.height = 'Please enter a valid height.';
    } else if (heightParsed.value <= 0) {
      errors.height = 'Height must be greater than zero.';
    } else if (Math.abs(heightParsed.value) > MAX_ABS) {
      errors.height = 'Height is too large.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const { ratioWidth, ratioHeight } = resolveRatioParts(
    input.presetId as AspectPresetId,
    customW,
    customH
  );

  const seedWidth =
    input.lastEdited === 'width'
      ? widthParsed.value!
      : (widthParsed.value ?? 1);
  const seedHeight =
    input.lastEdited === 'height'
      ? heightParsed.value!
      : (heightParsed.value ?? 1);

  try {
    return {
      errors,
      result: calculateCssAspectRatio({
        presetId: input.presetId,
        ratioWidth,
        ratioHeight,
        width: seedWidth,
        height: seedHeight,
        unit: input.unit,
        lastEdited: input.lastEdited,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate CSS aspect ratio.' },
      result: null,
    };
  }
}

export function syncPairedDraft(
  input: CssAspectRatioInput
): CssAspectRatioInput {
  const evaluation = evaluateCssAspectRatio(input);
  if (!evaluation.result) return input;
  const { width, height } = evaluation.result;
  if (input.lastEdited === 'width') {
    return {
      ...input,
      height: String(Number(height.toPrecision(10))),
    };
  }
  return {
    ...input,
    width: String(Number(width.toPrecision(10))),
  };
}
