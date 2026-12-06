import { calculateTirads } from './calculation';
import type {
  TiradsFieldErrors,
  TiradsInput,
  TiradsResult,
} from './types';

export interface TiradsValidation {
  errors: TiradsFieldErrors;
  result: TiradsResult | null;
}

export function validateTiradsInput(input: TiradsInput): TiradsValidation {
  const errors: TiradsFieldErrors = {};

  if (input.composition == null) errors.composition = 'Select composition.';
  if (input.echogenicity == null) errors.echogenicity = 'Select echogenicity.';
  if (input.shape == null) errors.shape = 'Select shape.';
  if (input.margin == null) errors.margin = 'Select margin.';

  const fociSelected =
    input.foci.noneOrCometTail ||
    input.foci.macrocalcifications ||
    input.foci.rimCalcifications ||
    input.foci.punctate;
  if (!fociSelected) {
    errors.foci = 'Select none/comet-tail or one or more calcification types.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return { errors: {}, result: calculateTirads(input) };
}
