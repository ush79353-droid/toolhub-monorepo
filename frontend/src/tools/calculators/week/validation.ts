import {
  calculateWeeksBetweenDates,
  isValidDate,
} from './calculation';
import type {
  WeekCalculatorInput,
  WeekCalculatorResult,
  WeekFieldErrors,
} from './types';

export function evaluateWeekCalculator(input: WeekCalculatorInput): {
  errors: WeekFieldErrors;
  result: WeekCalculatorResult | null;
} {
  const errors: WeekFieldErrors = {};

  if (!input.startingDate.trim()) {
    errors.startingDate = 'Please select a starting date.';
  } else if (!isValidDate(input.startingDate)) {
    errors.startingDate = 'Please enter a valid date.';
  }

  if (!input.endingDate.trim()) {
    errors.endingDate = 'Please select an ending date.';
  } else if (!isValidDate(input.endingDate)) {
    errors.endingDate = 'Please enter a valid date.';
  }

  if (errors.startingDate || errors.endingDate) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateWeeksBetweenDates(input),
    };
  } catch (e) {
    const msg =
      e instanceof Error
        ? e.message
        : 'Last day must be on or after the starting day.';
    return {
      errors: { form: msg, endingDate: msg },
      result: null,
    };
  }
}
