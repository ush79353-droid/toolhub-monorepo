import { calculateMonthsBetweenDates, isValidDate } from './calculation';
import type {
  MonthCalculationResult,
  MonthFieldErrors,
  MonthInput,
} from './types';

export function evaluateMonth(input: MonthInput): {
  errors: MonthFieldErrors;
  result: MonthCalculationResult | null;
} {
  const errors: MonthFieldErrors = {};
  const start = input.startDate.trim();
  const end = input.endDate.trim();

  if (start === '' && end === '') {
    return { errors, result: null };
  }
  if (start === '') {
    errors.startDate = 'Please enter a starting date.';
  } else if (!isValidDate(start)) {
    errors.startDate = 'Please enter valid dates.';
  }
  if (end === '') {
    errors.endDate = 'Please enter an ending date.';
  } else if (!isValidDate(end)) {
    errors.endDate = 'Please enter valid dates.';
  }

  if (errors.startDate || errors.endDate) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateMonthsBetweenDates(start, end),
    };
  } catch {
    errors.form = 'Please enter valid dates.';
    return { errors, result: null };
  }
}
