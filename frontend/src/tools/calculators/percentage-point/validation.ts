import { buildPercentagePointResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type PercentagePointFieldErrors,
  type PercentagePointInput,
  type PercentagePointResult,
} from './types';

export function evaluatePercentagePoint(input: PercentagePointInput): {
  errors: PercentagePointFieldErrors;
  result: PercentagePointResult | null;
  incomplete: boolean;
} {
  const errors: PercentagePointFieldErrors = {};
  const mode = input.openMode;

  if (mode === 'points') {
    const p1Raw = input.points.p1;
    const p2Raw = input.points.p2;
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
    const result = buildPercentagePointResult({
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

  if (mode === 'numeric') {
    const ivRaw = input.numeric.initialValue;
    const itRaw = input.numeric.initialTotal;
    const fvRaw = input.numeric.finalValue;
    const ftRaw = input.numeric.finalTotal;
    const iv = parseNumber(ivRaw);
    const it = parseNumber(itRaw);
    const fv = parseNumber(fvRaw);
    const ft = parseNumber(ftRaw);

    if (ivRaw.trim() && iv == null)
      errors.initialValue = 'Enter a valid number.';
    if (itRaw.trim() && it == null)
      errors.initialTotal = 'Enter a valid number.';
    if (fvRaw.trim() && fv == null)
      errors.finalValue = 'Enter a valid number.';
    if (ftRaw.trim() && ft == null)
      errors.finalTotal = 'Enter a valid number.';

    if (it != null && it === 0) {
      errors.initialTotal = 'Initial total cannot be zero.';
    }
    if (ft != null && ft === 0) {
      errors.finalTotal = 'Final total cannot be zero.';
    }

    const filled = Boolean(
      ivRaw.trim() && itRaw.trim() && fvRaw.trim() && ftRaw.trim(),
    );
    if (
      errors.initialValue ||
      errors.initialTotal ||
      errors.finalValue ||
      errors.finalTotal
    ) {
      return { errors, result: null, incomplete: !filled };
    }
    if (!filled || iv == null || it == null || fv == null || ft == null) {
      return { errors, result: null, incomplete: true };
    }

    const result = buildPercentagePointResult({
      mode,
      precision: input.precision,
      initialValue: iv,
      initialTotal: it,
      finalValue: fv,
      finalTotal: ft,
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

  // convert
  const amountRaw = input.convert.amount;
  const amount = parseNumber(amountRaw);
  if (amountRaw.trim() && amount == null) {
    errors.amount = 'Enter a valid number.';
  }
  const filled = Boolean(amountRaw.trim());
  if (errors.amount) {
    return { errors, result: null, incomplete: !filled };
  }
  if (!filled || amount == null) {
    return { errors, result: null, incomplete: true };
  }

  const result = buildPercentagePointResult({
    mode,
    precision: input.precision,
    amount,
    from: input.convert.from,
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

export function resetPercentagePointCalculator(): PercentagePointInput {
  return createDefaultInput();
}

export function clearPercentagePointCalculator(): PercentagePointInput {
  return createBlankInput();
}
