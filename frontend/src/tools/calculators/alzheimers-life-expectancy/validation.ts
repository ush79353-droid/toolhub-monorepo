import { calculateAlzheimersLifeExpectancy } from './calculation';
import type {
  AlzheimersFieldErrors,
  AlzheimersInput,
  AlzheimersResult,
  AlzheimersStage,
} from './types';

export interface AlzheimersValidation {
  isValid: boolean;
  errors: AlzheimersFieldErrors;
  result: AlzheimersResult | null;
}

const VALID: ReadonlySet<string> = new Set([
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
]);

export function validateAlzheimersInput(
  input: AlzheimersInput,
): AlzheimersValidation {
  if (!VALID.has(input.stage)) {
    return {
      isValid: false,
      errors: { form: 'Select a valid Alzheimer stage.' },
      result: null,
    };
  }
  const result = calculateAlzheimersLifeExpectancy({
    stage: input.stage as AlzheimersStage,
  });
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not look up stage.' },
      result: null,
    };
  }
  return { isValid: true, errors: {}, result };
}
