import { calculateGoutDiagnosis, isInputComplete } from './calculation';
import type {
  GoutDiagnosisFieldErrors,
  GoutDiagnosisInput,
  GoutDiagnosisResult,
} from './types';

export interface GoutDiagnosisValidation {
  isValid: boolean;
  errors: GoutDiagnosisFieldErrors;
  result: GoutDiagnosisResult | null;
  answeredCount: number;
}

const TOTAL_FIELDS = 7;

export function countAnswered(input: GoutDiagnosisInput): number {
  let n = 0;
  if (input.sex !== '') n += 1;
  if (input.previousArthritisAttack !== '') n += 1;
  if (input.onsetWithinOneDay !== '') n += 1;
  if (input.jointRedness !== '') n += 1;
  if (input.firstMtpInvolved !== '') n += 1;
  if (input.hypertensionOrCvd !== '') n += 1;
  if (input.serumUricAcidAboveThreshold !== '') n += 1;
  return n;
}

export function validateGoutDiagnosisInput(
  input: GoutDiagnosisInput,
): GoutDiagnosisValidation {
  const answeredCount = countAnswered(input);

  if (answeredCount === 0) {
    return { isValid: false, errors: {}, result: null, answeredCount };
  }

  if (!isInputComplete(input)) {
    return {
      isValid: false,
      errors: {
        form: 'Select sex and answer every clinical question (Yes/No) to compute the Janssens gout score and likelihood group.',
      },
      result: null,
      answeredCount,
    };
  }

  const result = calculateGoutDiagnosis(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute gout clinical score.' },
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