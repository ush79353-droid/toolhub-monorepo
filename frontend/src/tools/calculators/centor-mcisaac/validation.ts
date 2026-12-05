import {
  agePoints,
  calculateCentorFromInput,
  yesNoPoints,
} from './calculation';
import type { CentorFieldErrors, CentorInput, CentorResult } from './types';

export interface CentorValidation {
  isValid: boolean;
  errors: CentorFieldErrors;
  result: CentorResult | null;
  answeredCount: number;
}

export function validateCentorInput(input: CentorInput): CentorValidation {
  const fields = [
    yesNoPoints(input.fever),
    yesNoPoints(input.tonsillarExudate),
    yesNoPoints(input.tenderNodes),
    yesNoPoints(input.coughAbsent),
    agePoints(input.ageBand),
  ];
  const answeredCount = fields.filter((v) => v !== null).length;

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount: 0 };
  }
  if (answeredCount < 5) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  const result = calculateCentorFromInput(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Answer all five criteria to compute the McIsaac score.' },
      result: null,
      answeredCount,
    };
  }
  return { isValid: true, errors: {}, result, answeredCount };
}
