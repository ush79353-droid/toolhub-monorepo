import { buildPercentageOfPercentageResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type PercentageOfPercentageFieldErrors,
  type PercentageOfPercentageInput,
  type PercentageOfPercentageResult,
} from './types';

export function evaluatePercentageOfPercentage(
  input: PercentageOfPercentageInput,
): {
  errors: PercentageOfPercentageFieldErrors;
  result: PercentageOfPercentageResult | null;
  incomplete: boolean;
} {
  const errors: PercentageOfPercentageFieldErrors = {};
  const mode = input.openMode;

  if (mode === 'of-percentage') {
    const p1Raw = input.ofPercentage.p1;
    const p2Raw = input.ofPercentage.p2;
    const p1 = parseNumber(p1Raw);
    const p2 = parseNumber(p2Raw);
    if (p1Raw.trim() && p1 == null) errors.p1 = 'Enter a valid number.';
    if (p2Raw.trim() && p2 == null) errors.p2 = 'Enter a valid number.';
    const filled = Boolean(p1Raw.trim() && p2Raw.trim());
    if (errors.p1 || errors.p2) {
      return { errors, result: null, incomplete: !filled };
    }
    if (!filled || p1 == null || p2 == null) {
      return { errors, result: null, incomplete: true };
    }
    const result = buildPercentageOfPercentageResult({
      mode,
      precision: input.precision,
      p1,
      p2,
    });
    if (!result) {
      return {
        errors: { form: 'Unable to calculate with these values.' },
        result: null,
        incomplete: false,
      };
    }
    return { errors: {}, result, incomplete: false };
  }

  if (mode === 'of-value') {
    const percentRaw = input.ofValue.percent;
    const valueRaw = input.ofValue.value;
    const percent = parseNumber(percentRaw);
    const value = parseNumber(valueRaw);
    if (percentRaw.trim() && percent == null)
      errors.percent = 'Enter a valid number.';
    if (valueRaw.trim() && value == null) errors.value = 'Enter a valid number.';
    const filled = Boolean(percentRaw.trim() && valueRaw.trim());
    if (errors.percent || errors.value) {
      return { errors, result: null, incomplete: !filled };
    }
    if (!filled || percent == null || value == null) {
      return { errors, result: null, incomplete: true };
    }
    const result = buildPercentageOfPercentageResult({
      mode,
      precision: input.precision,
      percent,
      value,
    });
    if (!result) {
      return {
        errors: { form: 'Unable to calculate with these values.' },
        result: null,
        incomplete: false,
      };
    }
    return { errors: {}, result, incomplete: false };
  }

  // successive
  const valueRaw = input.successive.value;
  const p1Raw = input.successive.p1;
  const p2Raw = input.successive.p2;
  const value = parseNumber(valueRaw);
  const p1 = parseNumber(p1Raw);
  const p2 = parseNumber(p2Raw);
  if (valueRaw.trim() && value == null) errors.value = 'Enter a valid number.';
  if (p1Raw.trim() && p1 == null) errors.p1 = 'Enter a valid number.';
  if (p2Raw.trim() && p2 == null) errors.p2 = 'Enter a valid number.';

  if (p1 != null && input.successive.dir1 === 'decrease' && p1 >= 100) {
    errors.p1 = 'Decrease percentage must be less than 100%.';
  }
  if (p2 != null && input.successive.dir2 === 'decrease' && p2 >= 100) {
    errors.p2 = 'Decrease percentage must be less than 100%.';
  }
  if (p1 != null && input.successive.dir1 === 'increase' && p1 <= -100) {
    errors.p1 = 'Increase percentage must be greater than −100%.';
  }
  if (p2 != null && input.successive.dir2 === 'increase' && p2 <= -100) {
    errors.p2 = 'Increase percentage must be greater than −100%.';
  }

  const filled = Boolean(valueRaw.trim() && p1Raw.trim() && p2Raw.trim());
  if (errors.value || errors.p1 || errors.p2) {
    return { errors, result: null, incomplete: !filled };
  }
  if (!filled || value == null || p1 == null || p2 == null) {
    return { errors, result: null, incomplete: true };
  }

  const result = buildPercentageOfPercentageResult({
    mode,
    precision: input.precision,
    value,
    p1,
    p2,
    dir1: input.successive.dir1,
    dir2: input.successive.dir2,
  });
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with these values.' },
      result: null,
      incomplete: false,
    };
  }
  return { errors: {}, result, incomplete: false };
}

export function resetPercentageOfPercentageCalculator(): PercentageOfPercentageInput {
  return createDefaultInput();
}

export function clearPercentageOfPercentageCalculator(): PercentageOfPercentageInput {
  return createBlankInput();
}
