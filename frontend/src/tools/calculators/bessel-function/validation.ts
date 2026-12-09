import { buildBesselResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type BesselFunctionFieldErrors,
  type BesselFunctionInput,
  type BesselFunctionResult,
} from './types';

export function evaluateBesselFunction(input: BesselFunctionInput): {
  errors: BesselFunctionFieldErrors;
  result: BesselFunctionResult | null;
  incomplete: boolean;
} {
  const errors: BesselFunctionFieldErrors = {};
  const order = parseNumber(input.order);

  if (input.order.trim() && order == null) {
    errors.order = 'Please enter a valid numerical order.';
  }

  if (input.mode === 'real') {
    const x = parseNumber(input.x);
    if (input.x.trim() && x == null) {
      errors.x = 'Please enter a valid numerical value.';
    }
    if (errors.order || errors.x) {
      return { errors, result: null, incomplete: true };
    }
    if (!input.order.trim() || !input.x.trim()) {
      const soft: BesselFunctionFieldErrors = {};
      if (!input.order.trim()) soft.order = 'Please enter the order n.';
      if (!input.x.trim()) soft.x = 'Please enter x.';
      return { errors: soft, result: null, incomplete: true };
    }
    if (order == null || x == null) {
      return { errors, result: null, incomplete: true };
    }
    if (Math.abs(order) > 50) {
      return {
        errors: {
          order: 'Order |n| > 50 is outside the supported range for this calculator.',
        },
        result: null,
        incomplete: false,
      };
    }
    if (Math.abs(x) > 200) {
      return {
        errors: {
          x: 'Argument |x| > 200 is outside the supported range for this calculator.',
        },
        result: null,
        incomplete: false,
      };
    }
    const result = buildBesselResult({ mode: 'real', order, x });
    if (!result) {
      return {
        errors: {
          form: 'Unable to evaluate Bessel functions for these parameters.',
        },
        result: null,
        incomplete: false,
      };
    }
    return { errors: {}, result, incomplete: false };
  }

  // complex
  const re = parseNumber(input.realPart);
  const im = parseNumber(input.imagPart);
  if (input.realPart.trim() && re == null) {
    errors.realPart = 'Please enter a valid numerical value.';
  }
  if (input.imagPart.trim() && im == null) {
    errors.imagPart = 'Please enter a valid numerical value.';
  }
  if (errors.order || errors.realPart || errors.imagPart) {
    return { errors, result: null, incomplete: true };
  }
  if (!input.order.trim() || (!input.realPart.trim() && !input.imagPart.trim())) {
    const soft: BesselFunctionFieldErrors = {};
    if (!input.order.trim()) soft.order = 'Please enter the order n.';
    if (!input.realPart.trim() && !input.imagPart.trim()) {
      soft.realPart = 'Please enter the real or imaginary part of x.';
    }
    return { errors: soft, result: null, incomplete: true };
  }
  if (order == null) {
    return { errors, result: null, incomplete: true };
  }
  const reV = re ?? 0;
  const imV = im ?? 0;
  if (!input.realPart.trim() && input.imagPart.trim()) {
    // imag only ok
  }
  if (Math.abs(order) > 30 || Math.hypot(reV, imV) > 40) {
    return {
      errors: {
        form: 'Complex evaluation is limited to moderate |n| and |x|. Try smaller values.',
      },
      result: null,
      incomplete: false,
    };
  }
  const result = buildBesselResult({
    mode: 'complex',
    order,
    re: input.realPart.trim() ? reV : 0,
    im: input.imagPart.trim() ? imV : 0,
  });
  if (!result) {
    return {
      errors: {
        form: 'Unable to evaluate complex Bessel functions for these parameters.',
      },
      result: null,
      incomplete: false,
    };
  }
  return { errors: {}, result, incomplete: false };
}

export function resetBesselFunctionCalculator(): BesselFunctionInput {
  return createDefaultInput();
}

export function clearBesselFunctionCalculator(): BesselFunctionInput {
  return createBlankInput();
}
