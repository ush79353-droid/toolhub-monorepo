import { calculateCovid19MortalityRisk } from './calculation';
import type {
  Covid19MortalityRiskFieldErrors,
  Covid19MortalityRiskInput,
  Covid19MortalityRiskResult,
} from './types';

export interface Covid19MortalityRiskValidation {
  errors: Covid19MortalityRiskFieldErrors;
  result: Covid19MortalityRiskResult;
}

export function validateCovid19MortalityRiskInput(
  input: Covid19MortalityRiskInput,
): Covid19MortalityRiskValidation {
  const errors: Covid19MortalityRiskFieldErrors = {};
  if (input.ageRaw.trim() !== '') {
    const age = Number(input.ageRaw);
    if (!Number.isFinite(age) || age < 0 || age > 120) {
      errors.ageRaw = 'Enter a plausible age in years.';
    }
  }
  return {
    errors,
    result: calculateCovid19MortalityRisk(input),
  };
}
