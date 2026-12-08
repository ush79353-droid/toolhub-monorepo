import { calculateChristmasTreeFootprint } from './calculation';
import type {
  ChristmasTreeFootprintFieldErrors,
  ChristmasTreeFootprintInput,
  ChristmasTreeFootprintResult,
} from './types';

export function validateChristmasTreeFootprintInput(
  input: ChristmasTreeFootprintInput,
): {
  errors: ChristmasTreeFootprintFieldErrors;
  result: ChristmasTreeFootprintResult | null;
} {
  try {
    const result = calculateChristmasTreeFootprint(input);
    return { errors: {}, result };
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Invalid input.';
    return { errors: { form: message }, result: null };
  }
}
