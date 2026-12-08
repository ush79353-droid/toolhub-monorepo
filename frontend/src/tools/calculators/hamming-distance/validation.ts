import {
  calculateHammingDistance,
  validateBinaryInput,
  validateDecimalInput,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type HammingDistanceFieldErrors,
  type HammingDistanceInput,
  type HammingDistanceResult,
  type InputSystem,
} from './types';

export function validateHammingInputs(
  input: HammingDistanceInput,
): HammingDistanceFieldErrors {
  const errors: HammingDistanceFieldErrors = {};

  if (input.inputSystem === 'binary') {
    if (input.message1.trim()) {
      const v = validateBinaryInput(input.message1);
      if (!v.ok && v.error) errors.message1 = v.error;
    }
    if (input.message2.trim()) {
      const v = validateBinaryInput(input.message2);
      if (!v.ok && v.error) errors.message2 = v.error;
    }
    const v1 = validateBinaryInput(input.message1);
    const v2 = validateBinaryInput(input.message2);
    if (
      input.message1.trim() &&
      input.message2.trim() &&
      v1.ok &&
      v2.ok &&
      v1.value &&
      v2.value &&
      v1.value.length !== v2.value.length
    ) {
      errors.form = 'Both binary strings must have the same length.';
    }
  } else {
    if (input.message1.trim()) {
      const v = validateDecimalInput(input.message1);
      if (!v.ok && v.error) errors.message1 = v.error;
    }
    if (input.message2.trim()) {
      const v = validateDecimalInput(input.message2);
      if (!v.ok && v.error) errors.message2 = v.error;
    }
  }

  return errors;
}

export function evaluateHammingDistance(input: HammingDistanceInput): {
  errors: HammingDistanceFieldErrors;
  result: HammingDistanceResult | null;
  incomplete: boolean;
} {
  const errors = validateHammingInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  if (!input.message1.trim() || !input.message2.trim()) {
    return { errors, result: null, incomplete: true };
  }

  const result = calculateHammingDistance({
    inputSystem: input.inputSystem,
    message1: input.message1,
    message2: input.message2,
  });

  if (!result) {
    return {
      errors: { form: 'Unable to calculate Hamming distance.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function applyHammingEdit(
  prev: HammingDistanceInput,
  patch: Partial<HammingDistanceInput>,
): HammingDistanceInput {
  if (patch.inputSystem != null && patch.inputSystem !== prev.inputSystem) {
    // Do not silently reinterpret values across number systems.
    return {
      inputSystem: patch.inputSystem,
      message1: '',
      message2: '',
    };
  }
  return { ...prev, ...patch };
}

export function resetHammingCalculator(): HammingDistanceInput {
  return createDefaultInput();
}

export function clearHammingCalculator(
  inputSystem: InputSystem = 'binary',
): HammingDistanceInput {
  return createBlankInput(inputSystem);
}
