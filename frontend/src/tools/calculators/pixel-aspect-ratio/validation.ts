import {
  calculatePixelAspectRatio,
  resolveRatioParts,
} from './calculation';
import type {
  AspectPresetId,
  PixelAspectRatioFieldErrors,
  PixelAspectRatioInput,
  PixelAspectRatioResult,
} from './types';
import { ASPECT_PRESETS } from './types';

/** Safe upper bound for pixel sides (avoids overflow in W×H products). */
const MAX_PX = 1_000_000_000;

function parsePositiveInteger(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
  notInteger: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') {
    return { value: null, blank: true, invalid: false, notInteger: false };
  }
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true, notInteger: false };
  }
  if (!/^[+-]?\d+(\.0+)?$/.test(cleaned)) {
    // Reject decimals and non-numeric junk; allow "12.0" as integer 12.
    if (/^[+-]?\d+\.\d+$/.test(cleaned)) {
      return { value: null, blank: false, invalid: true, notInteger: true };
    }
    return { value: null, blank: false, invalid: true, notInteger: false };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) {
    return { value: null, blank: false, invalid: true, notInteger: false };
  }
  if (!Number.isInteger(n)) {
    return { value: null, blank: false, invalid: true, notInteger: true };
  }
  return { value: n, blank: false, invalid: false, notInteger: false };
}

function parsePositiveRatio(raw: string): {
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

export function evaluatePixelAspectRatio(
  input: PixelAspectRatioInput
): {
  errors: PixelAspectRatioFieldErrors;
  result: PixelAspectRatioResult | null;
} {
  const errors: PixelAspectRatioFieldErrors = {};

  if (!ASPECT_PRESETS.some((p) => p.id === input.presetId)) {
    return {
      errors: { form: 'Please select a valid aspect ratio preset.' },
      result: null,
    };
  }

  let customW = 16;
  let customH = 9;
  if (input.presetId === 'custom') {
    const cw = parsePositiveRatio(input.customRatioWidth);
    const ch = parsePositiveRatio(input.customRatioHeight);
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

  const widthParsed = parsePositiveInteger(input.width);
  const heightParsed = parsePositiveInteger(input.height);

  if (input.lastEdited === 'width') {
    if (widthParsed.blank) {
      errors.width = 'Please enter a valid pixel width.';
    } else if (widthParsed.notInteger) {
      errors.width = 'Pixel width must be a whole number.';
    } else if (widthParsed.invalid || widthParsed.value == null) {
      errors.width = 'Please enter a valid pixel width.';
    } else if (widthParsed.value <= 0) {
      errors.width = 'Pixel width must be greater than zero.';
    } else if (widthParsed.value > MAX_PX) {
      errors.width = 'Pixel width is too large.';
    }
  } else {
    if (heightParsed.blank) {
      errors.height = 'Please enter a valid pixel height.';
    } else if (heightParsed.notInteger) {
      errors.height = 'Pixel height must be a whole number.';
    } else if (heightParsed.invalid || heightParsed.value == null) {
      errors.height = 'Please enter a valid pixel height.';
    } else if (heightParsed.value <= 0) {
      errors.height = 'Pixel height must be greater than zero.';
    } else if (heightParsed.value > MAX_PX) {
      errors.height = 'Pixel height is too large.';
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
      result: calculatePixelAspectRatio({
        presetId: input.presetId,
        ratioWidth,
        ratioHeight,
        width: seedWidth,
        height: seedHeight,
        lastEdited: input.lastEdited,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate pixel aspect ratio.' },
      result: null,
    };
  }
}

/** Keep the paired dimension in sync after a valid calculation. */
export function syncPairedDraft(
  input: PixelAspectRatioInput
): PixelAspectRatioInput {
  const evaluation = evaluatePixelAspectRatio(input);
  if (!evaluation.result) return input;
  const { widthPx, heightPx } = evaluation.result;
  if (input.lastEdited === 'width') {
    return { ...input, height: String(heightPx) };
  }
  return { ...input, width: String(widthPx) };
}
