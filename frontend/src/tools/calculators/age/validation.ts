import { calculateAge, isValidDate, compareCalendarDates } from './calculation';
import type {
  AgeCalculationResult,
  AgeCalculatorInput,
  AgeFieldErrors,
} from './types';

export function evaluateAge(input: AgeCalculatorInput): {
  errors: AgeFieldErrors;
  result: AgeCalculationResult | null;
} {
  const errors: AgeFieldErrors = {};
  const birth = input.birthDate.trim();
  const calc = input.calculationDate.trim();

  if (!birth) {
    errors.birthDate = 'Please enter your date of birth.';
  } else if (!isValidDate(birth)) {
    errors.birthDate = 'Please enter a valid date of birth.';
  }

  if (!calc) {
    errors.calculationDate = 'Please enter a calculation date.';
  } else if (!isValidDate(calc)) {
    errors.calculationDate = 'Please enter a valid calculation date.';
  }

  if (!errors.birthDate && !errors.calculationDate) {
    if (compareCalendarDates(calc, birth) < 0) {
      errors.calculationDate =
        'Calculation date cannot be earlier than your date of birth.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    const result = calculateAge(
      birth,
      calc,
      input.includeEndDate,
      input.resultFormat
    );
    return { errors, result };
  } catch {
    errors.form = 'Unable to calculate age for these dates.';
    return { errors, result: null };
  }
}
