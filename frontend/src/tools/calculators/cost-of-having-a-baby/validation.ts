import { calculateBabyCost, parseExpenseAmount } from './calculation';
import {
  EXPENSE_CATEGORIES,
  type BabyCostFieldErrors,
  type BabyCostInput,
  type BabyCostResult,
} from './types';

export function evaluateBabyCost(
  input: BabyCostInput,
  rates: Record<string, number>,
  ratesAvailable: boolean
): { errors: BabyCostFieldErrors; result: BabyCostResult | null } {
  const errors: BabyCostFieldErrors = {};

  for (const cat of EXPENSE_CATEGORIES) {
    for (const field of cat.fields) {
      const line = input.expenses[field.id];
      if (!line) continue;
      const parsed = parseExpenseAmount(line.amount);
      if (parsed == null) {
        errors[field.id] = 'Enter a valid number.';
      } else if (parsed < 0) {
        errors[field.id] = 'Amount cannot be negative.';
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const { result, error } = calculateBabyCost({
    childrenCount: input.childrenCount,
    expenses: input.expenses,
    displayCurrency: input.displayCurrency,
    rates,
    ratesAvailable,
  });

  if (error) {
    return { errors: { form: error }, result: null };
  }

  return { errors, result };
}
