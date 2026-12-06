import { calculateJunctionBox } from './calculation';
import type {
  JunctionBoxFieldErrors,
  JunctionBoxInput,
  JunctionBoxResult,
} from './types';

export interface JunctionBoxValidation {
  isValid: boolean;
  errors: JunctionBoxFieldErrors;
  result: JunctionBoxResult | null;
}

export function validateJunctionBoxInput(
  input: JunctionBoxInput,
): JunctionBoxValidation {
  const any =
    Boolean(input.straightHorizontal) ||
    Boolean(input.straightVertical) ||
    input.left.enabled ||
    input.right.enabled ||
    input.top.enabled ||
    input.bottom.enabled;

  if (!any) {
    return { isValid: false, errors: {}, result: null };
  }

  try {
    const result = calculateJunctionBox(input);
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not size junction box.',
      },
      result: null,
    };
  }
}
