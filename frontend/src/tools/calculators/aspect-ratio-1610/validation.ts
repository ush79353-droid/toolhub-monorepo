import {
  calculateHeightFromWidth,
  calculateWidthFromHeight,
  convertDimensionUnit,
  pairFromHeight,
  pairFromWidth,
} from './calculation';
import type {
  AspectRatio1610FieldErrors,
  AspectRatio1610Input,
  AspectRatio1610Result,
  DimensionUnit,
} from './types';
import { DIMENSION_UNITS } from './types';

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

function isUnit(u: string): u is DimensionUnit {
  return (DIMENSION_UNITS as readonly string[]).includes(u);
}

export function evaluateAspectRatio1610(
  input: AspectRatio1610Input
): {
  errors: AspectRatio1610FieldErrors;
  result: AspectRatio1610Result | null;
} {
  const errors: AspectRatio1610FieldErrors = {};

  if (!isUnit(input.unit)) {
    return {
      errors: { form: 'Please select a valid unit.' },
      result: null,
    };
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

  try {
    if (input.lastEdited === 'width' && widthParsed.value != null) {
      return {
        errors,
        result: pairFromWidth(widthParsed.value, input.unit),
      };
    }
    if (input.lastEdited === 'height' && heightParsed.value != null) {
      return {
        errors,
        result: pairFromHeight(heightParsed.value, input.unit),
      };
    }
    return { errors, result: null };
  } catch {
    return {
      errors: { form: 'Unable to calculate 16:10 dimensions.' },
      result: null,
    };
  }
}

/** Convert both draft strings when the unit selector changes. */
export function convertInputUnits(
  input: AspectRatio1610Input,
  nextUnit: DimensionUnit
): AspectRatio1610Input {
  if (nextUnit === input.unit) return input;
  const patch: AspectRatio1610Input = {
    ...input,
    unit: nextUnit,
  };
  for (const key of ['width', 'height'] as const) {
    const parsed = parsePositive(input[key]);
    if (parsed.value == null || parsed.blank || parsed.invalid) continue;
    const converted = convertDimensionUnit(
      parsed.value,
      input.unit,
      nextUnit
    );
    patch[key] = String(Number(converted.toPrecision(10)));
  }
  return patch;
}

export function syncPairedDraft(
  input: AspectRatio1610Input
): AspectRatio1610Input {
  const evaluation = evaluateAspectRatio1610(input);
  if (!evaluation.result) return input;
  const { width, height } = evaluation.result;
  if (input.lastEdited === 'width') {
    return {
      ...input,
      height: String(Number(calculateHeightFromWidth(width).toPrecision(10))),
    };
  }
  return {
    ...input,
    width: String(Number(calculateWidthFromHeight(height).toPrecision(10))),
  };
}
