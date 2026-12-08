import {
  buildVerticalExaggerationResult,
  parseMapScale,
} from './calculation';
import type {
  VerticalExaggerationFieldErrors,
  VerticalExaggerationInput,
  VerticalExaggerationResult,
} from './types';

export function validateVerticalExaggerationInput(
  input: VerticalExaggerationInput,
): VerticalExaggerationFieldErrors {
  const errors: VerticalExaggerationFieldErrors = {};

  const vs = parseMapScale(input.verticalScale);
  if (!vs) {
    errors.verticalScale =
      'Enter a scale as 1/200, 0.005, or denominator 200.';
  }

  const hs = parseMapScale(input.horizontalScale);
  if (!hs) {
    errors.horizontalScale =
      'Enter a scale as 1/4000, 0.00025, or denominator 4000.';
  }

  return errors;
}

export function evaluateVerticalExaggeration(
  input: VerticalExaggerationInput,
): {
  errors: VerticalExaggerationFieldErrors;
  result: VerticalExaggerationResult | null;
} {
  const errors = validateVerticalExaggerationInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const vertical = parseMapScale(input.verticalScale)!;
  const horizontal = parseMapScale(input.horizontalScale)!;
  const result = buildVerticalExaggerationResult(vertical, horizontal);

  if (!Number.isFinite(result.ve) || !(result.ve > 0)) {
    return {
      errors: { form: 'Unable to compute a finite vertical exaggeration.' },
      result: null,
    };
  }

  return { errors: {}, result };
}

export function applyVerticalExaggerationEdit(
  prev: VerticalExaggerationInput,
  patch: Partial<VerticalExaggerationInput>,
): VerticalExaggerationInput {
  return { ...prev, ...patch };
}
