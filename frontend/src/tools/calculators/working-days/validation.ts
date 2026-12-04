import { evaluateBusinessDays } from '../business-days/validation';
import type {
  WorkingDaysFieldErrors,
  WorkingDaysInput,
  WorkingDaysResult,
} from './types';

export {
  validateStartDate,
  validateEndDate,
  validateHolidayDate,
  validateDateRange,
} from '../business-days/validation';

export function evaluateWorkingDays(input: WorkingDaysInput): {
  errors: WorkingDaysFieldErrors;
  result: WorkingDaysResult | null;
} {
  return evaluateBusinessDays(input);
}
