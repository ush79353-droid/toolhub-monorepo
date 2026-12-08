import { calculateArea, calculateMaterial } from './calculation';
import {
  createBlankAreaInput,
  createBlankMaterialInput,
  createDefaultAreaInput,
  createDefaultMaterialInput,
  type AreaFieldErrors,
  type AreaInput,
  type AreaResult,
  type MaterialFieldErrors,
  type MaterialInput,
  type MaterialResult,
} from './types';

export function evaluateArea(input: AreaInput): {
  errors: AreaFieldErrors;
  result: AreaResult | null;
} {
  try {
    return { errors: {}, result: calculateArea(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Unable to calculate roof area.',
      },
      result: null,
    };
  }
}

export function evaluateMaterial(input: MaterialInput): {
  errors: MaterialFieldErrors;
  result: MaterialResult | null;
} {
  try {
    return { errors: {}, result: calculateMaterial(input) };
  } catch (err) {
    return {
      errors: {
        form:
          err instanceof Error
            ? err.message
            : 'Unable to calculate material area.',
      },
      result: null,
    };
  }
}

export function resetArea(): AreaInput {
  return createDefaultAreaInput();
}

export function clearArea(): AreaInput {
  return createBlankAreaInput();
}

export function resetMaterial(): MaterialInput {
  return createDefaultMaterialInput();
}

export function clearMaterial(): MaterialInput {
  return createBlankMaterialInput();
}
