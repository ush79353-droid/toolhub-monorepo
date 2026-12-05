import {
  calculateFlagDimensions,
  calculateFlagLength,
  calculateFlagWidth,
  convertLength,
  formatMeasure,
} from './calculation';
import {
  LENGTH_UNITS,
  type FlagFieldErrors,
  type FlagInput,
  type FlagResult,
  type LengthUnit,
} from './types';

const MAX_ABS = 1e9;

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
  key: 'width' | 'length',
  errors: FlagFieldErrors
): void {
  const label = key === 'width' ? 'Width' : 'Length';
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

export function formatDim(n: number): string {
  const r = Math.round(n * 1e6) / 1e6;
  if (Number.isInteger(r)) return String(r);
  return String(r);
}

export function evaluateFlag(input: FlagInput): {
  errors: FlagFieldErrors;
  result: FlagResult | null;
} {
  const errors: FlagFieldErrors = {};

  if (!(LENGTH_UNITS as readonly string[]).includes(input.unit)) {
    return {
      errors: { form: 'Please select a valid unit.' },
      result: null,
    };
  }

  const widthParsed = parsePositive(input.width);
  const lengthParsed = parsePositive(input.length);
  const bothPresent = !widthParsed.blank && !lengthParsed.blank;

  if (bothPresent || !input.lockRatio) {
    if (bothPresent) {
      validateSide(widthParsed, 'width', errors);
      validateSide(lengthParsed, 'length', errors);
    } else if (input.lastEdited === 'width') {
      validateSide(widthParsed, 'width', errors);
      if (lengthParsed.blank) {
        errors.length = 'Please enter a valid length.';
      } else {
        validateSide(lengthParsed, 'length', errors);
      }
    } else {
      validateSide(lengthParsed, 'length', errors);
      if (widthParsed.blank) {
        errors.width = 'Please enter a valid width.';
      } else {
        validateSide(widthParsed, 'width', errors);
      }
    }
  } else if (input.lastEdited === 'width') {
    validateSide(widthParsed, 'width', errors);
  } else {
    validateSide(lengthParsed, 'length', errors);
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    let width: number;
    let length: number;

    if (input.lockRatio && !bothPresent) {
      if (input.lastEdited === 'width') {
        width = widthParsed.value!;
        length = calculateFlagLength(width);
      } else {
        length = lengthParsed.value!;
        width = calculateFlagWidth(length);
      }
    } else if (bothPresent) {
      width = widthParsed.value!;
      length = lengthParsed.value!;
      if (input.lockRatio) {
        if (input.lastEdited === 'width') {
          length = calculateFlagLength(width);
        } else {
          width = calculateFlagWidth(length);
        }
      }
    } else if (input.lastEdited === 'width' && widthParsed.value != null) {
      width = widthParsed.value;
      length = calculateFlagLength(width);
    } else if (lengthParsed.value != null) {
      length = lengthParsed.value;
      width = calculateFlagWidth(length);
    } else {
      return {
        errors: { form: 'Enter flag width or length.' },
        result: null,
      };
    }

    return {
      errors,
      result: calculateFlagDimensions(
        width,
        length,
        input.unit as LengthUnit
      ),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate flag dimensions.' },
      result: null,
    };
  }
}

/**
 * When ratio lock is on, keep the paired side in sync with 10:19.
 * When lock is off, do not overwrite the other dimension.
 */
export function syncPairedDraft(input: FlagInput): FlagInput {
  if (!input.lockRatio) return input;

  const widthParsed = parsePositive(input.width);
  const lengthParsed = parsePositive(input.length);

  if (input.lastEdited === 'width') {
    if (widthParsed.blank || widthParsed.invalid || widthParsed.value == null) {
      return input;
    }
    if (widthParsed.value <= 0) return input;
    return {
      ...input,
      length: formatDim(calculateFlagLength(widthParsed.value)),
    };
  }

  if (lengthParsed.blank || lengthParsed.invalid || lengthParsed.value == null) {
    return input;
  }
  if (lengthParsed.value <= 0) return input;
  return {
    ...input,
    width: formatDim(calculateFlagWidth(lengthParsed.value)),
  };
}

export function reexpressInputUnit(
  input: FlagInput,
  nextUnit: LengthUnit
): FlagInput {
  if (input.unit === nextUnit) return input;
  const w = parsePositive(input.width);
  const l = parsePositive(input.length);
  return {
    ...input,
    unit: nextUnit,
    width:
      w.value != null && !w.invalid
        ? formatDim(convertLength(w.value, input.unit, nextUnit))
        : input.width,
    length:
      l.value != null && !l.invalid
        ? formatDim(convertLength(l.value, input.unit, nextUnit))
        : input.length,
  };
}

export { formatMeasure };
