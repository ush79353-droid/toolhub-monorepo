import {
  buildDoublingTimeResult,
  calculateContinuousDoublingTime,
  calculateContinuousGrowthRateFromDoublingTime,
  calculateDoublingTime,
  calculateGrowthRateFromDoublingTime,
  parseNumber,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type DoublingTimeFieldErrors,
  type DoublingTimeInput,
  type DoublingTimeResult,
} from './types';

export function validateDoublingTimeInput(
  input: DoublingTimeInput,
): DoublingTimeFieldErrors {
  const errors: DoublingTimeFieldErrors = {};

  if (input.initialAmount.trim()) {
    const a = parseNumber(input.initialAmount);
    if (a == null || !(a > 0)) {
      errors.initialAmount = 'Enter a positive initial amount.';
    }
  }

  if (input.mode === 'doubling-time') {
    if (input.growthRatePercent.trim()) {
      const g = parseNumber(input.growthRatePercent);
      if (g == null) {
        errors.growthRatePercent = 'Enter a valid growth rate.';
      } else if (g === 0) {
        errors.growthRatePercent =
          'Zero growth does not produce a doubling time.';
      } else if (g < 0) {
        errors.growthRatePercent =
          'Negative growth is decline — there is no doubling time.';
      }
    }
  } else if (input.doublingTime.trim()) {
    const t = parseNumber(input.doublingTime);
    if (t == null) {
      errors.doublingTime = 'Enter a valid doubling time.';
    } else if (!(t > 0)) {
      errors.doublingTime = 'Doubling time must be positive.';
    }
  }

  return errors;
}

export function evaluateDoublingTime(input: DoublingTimeInput): {
  errors: DoublingTimeFieldErrors;
  result: DoublingTimeResult | null;
  incomplete: boolean;
} {
  const errors = validateDoublingTimeInput(input);
  if (
    errors.growthRatePercent ||
    errors.doublingTime ||
    errors.initialAmount
  ) {
    return { errors, result: null, incomplete: true };
  }

  const initial = parseNumber(input.initialAmount);
  if (initial == null || !(initial > 0)) {
    return {
      errors: input.initialAmount.trim()
        ? errors
        : { initialAmount: 'Enter a positive initial amount.' },
      result: null,
      incomplete: !input.initialAmount.trim(),
    };
  }

  if (input.mode === 'doubling-time') {
    if (!input.growthRatePercent.trim()) {
      return { errors, result: null, incomplete: true };
    }
    const pct = parseNumber(input.growthRatePercent);
    if (pct == null) {
      return {
        errors: { growthRatePercent: 'Enter a valid growth rate.' },
        result: null,
        incomplete: false,
      };
    }
    if (!(pct > 0)) {
      return {
        errors: {
          growthRatePercent:
            pct === 0
              ? 'Zero growth does not produce a doubling time.'
              : 'Negative growth is decline — there is no doubling time.',
        },
        result: null,
        incomplete: false,
      };
    }

    const rate = pct / 100;
    const doublingTime =
      input.model === 'continuous'
        ? calculateContinuousDoublingTime(rate)
        : calculateDoublingTime(rate);
    if (doublingTime == null) {
      return {
        errors: { form: 'Unable to calculate doubling time for this rate.' },
        result: null,
        incomplete: false,
      };
    }

    const result = buildDoublingTimeResult({
      mode: 'doubling-time',
      model: input.model,
      period: input.period,
      growthRateDecimal: rate,
      doublingTime,
      initialAmount: initial,
      precision: input.precision,
    });
    if (!result) {
      return {
        errors: { form: 'Unable to build doubling time result.' },
        result: null,
        incomplete: false,
      };
    }
    return { errors: {}, result, incomplete: false };
  }

  // growth-rate mode
  if (!input.doublingTime.trim()) {
    return { errors, result: null, incomplete: true };
  }
  const t = parseNumber(input.doublingTime);
  if (t == null || !(t > 0)) {
    return {
      errors: { doublingTime: 'Doubling time must be positive.' },
      result: null,
      incomplete: false,
    };
  }

  const rate =
    input.model === 'continuous'
      ? calculateContinuousGrowthRateFromDoublingTime(t)
      : calculateGrowthRateFromDoublingTime(t);
  if (rate == null) {
    return {
      errors: { form: 'Unable to calculate growth rate for this doubling time.' },
      result: null,
      incomplete: false,
    };
  }

  const result = buildDoublingTimeResult({
    mode: 'growth-rate',
    model: input.model,
    period: input.period,
    growthRateDecimal: rate,
    doublingTime: t,
    initialAmount: initial,
    precision: input.precision,
  });
  if (!result) {
    return {
      errors: { form: 'Unable to build growth rate result.' },
      result: null,
      incomplete: false,
    };
  }
  return { errors: {}, result, incomplete: false };
}

export function resetDoublingTimeCalculator(): DoublingTimeInput {
  return createDefaultInput();
}

export function clearDoublingTimeCalculator(
  mode: DoublingTimeInput['mode'] = 'doubling-time',
): DoublingTimeInput {
  return createBlankInput(mode);
}
