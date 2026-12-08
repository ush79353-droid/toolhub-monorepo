import { ITEM_META, calculateReduceYourPlastic } from './calculation';
import type {
  ReducePlasticItemId,
  ReduceYourPlasticFieldErrors,
  ReduceYourPlasticInput,
  ReduceYourPlasticResult,
} from './types';

export function validateReduceYourPlasticInput(
  input: ReduceYourPlasticInput,
): {
  errors: ReduceYourPlasticFieldErrors;
  result: ReduceYourPlasticResult | null;
} {
  const errors: ReduceYourPlasticFieldErrors = {};

  for (const id of Object.keys(ITEM_META) as ReducePlasticItemId[]) {
    const state = input[id];
    if (!state.enabled) continue;
    for (const field of ['current', 'goal'] as const) {
      const raw = state[field].trim();
      const key = `${id}.${field}`;
      if (raw === '') {
        errors[key] = 'Enter a value.';
        continue;
      }
      const n = Number(raw);
      if (!Number.isFinite(n)) {
        errors[key] = 'Enter a valid number.';
        continue;
      }
      if (n < 0) {
        errors[key] = 'Cannot be negative.';
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const result = calculateReduceYourPlastic(input);
  if (!result) {
    errors.form = 'Select at least one plastic item.';
  }
  return { errors, result };
}
