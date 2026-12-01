import { calculateSofaScore } from './calculation';
import type {
  SofaScoreFieldErrors,
  SofaScoreInput,
  SofaScoreResult,
} from './types';
import { DOMAIN_OPTIONS, type SofaDomain } from './types';

export type SofaScoreValidation = {
  errors: SofaScoreFieldErrors;
  result: SofaScoreResult | null;
};

const DOMAINS: SofaDomain[] = [
  'respiratory',
  'coagulation',
  'liver',
  'cardiovascular',
  'cns',
  'renal',
];

export function validateSofaScoreInput(
  input: SofaScoreInput,
): SofaScoreValidation {
  const errors: SofaScoreFieldErrors = {};

  for (const domain of DOMAINS) {
    const value = input[domain];
    if (!value) {
      errors[domain] = 'Select a value.';
      continue;
    }
    if (!DOMAIN_OPTIONS[domain].some((o) => o.value === value)) {
      errors[domain] = 'Select a valid SOFA stratum.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const result = calculateSofaScore(input);
  if (!result) {
    return { errors: { form: 'Unable to score SOFA.' }, result: null };
  }

  return { errors, result };
}
