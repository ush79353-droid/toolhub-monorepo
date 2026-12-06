import { calculateCharlson, isInputComplete } from './calculation';
import type {
  CharlsonFieldErrors,
  CharlsonInput,
  CharlsonResult,
} from './types';

export interface CharlsonValidation {
  isValid: boolean;
  errors: CharlsonFieldErrors;
  result: CharlsonResult | null;
  answeredCount: number;
}

const TOTAL_FIELDS = 17;

export function countAnswered(input: CharlsonInput): number {
  let n = 0;
  if (input.ageBand !== '') n += 1;
  const checks: (string | '')[] = [
    input.myocardialInfarction,
    input.congestiveHeartFailure,
    input.peripheralVascularDisease,
    input.cerebrovascularDisease,
    input.dementia,
    input.chronicPulmonaryDisease,
    input.rheumatologicDisease,
    input.pepticUlcerDisease,
    input.liverDisease,
    input.diabetes,
    input.hemiplegiaOrParaplegia,
    input.renalDisease,
    input.malignancy,
    input.leukemia,
    input.lymphoma,
    input.aids,
  ];
  for (const v of checks) {
    if (v !== '') n += 1;
  }
  return n;
}

export function validateCharlsonInput(input: CharlsonInput): CharlsonValidation {
  const answeredCount = countAnswered(input);

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  if (!isInputComplete(input)) {
    return {
      isValid: false,
      errors: {
        form: 'Select age and answer every comorbidity field (Yes/No or severity) to compute the age-adjusted CCI and survival estimate.',
      },
      result: null,
      answeredCount,
    };
  }

  const result = calculateCharlson(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute Charlson score.' },
      result: null,
      answeredCount: TOTAL_FIELDS,
    };
  }

  return {
    isValid: true,
    errors: {},
    result,
    answeredCount: TOTAL_FIELDS,
  };
}