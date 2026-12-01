import { calculateIncidenceRate } from './calculation';
import type {
  IncidenceRateFieldErrors,
  IncidenceRateInput,
  IncidenceRateResult,
} from './types';

export interface IncidenceRateValidation {
  errors: IncidenceRateFieldErrors;
  result: IncidenceRateResult | null;
}

export function validateIncidenceRateInput(
  input: IncidenceRateInput,
): IncidenceRateValidation {
  const errors: IncidenceRateFieldErrors = {};

  const casesBlank = input.casesRaw.trim() === '';
  const popBlank = input.populationRaw.trim() === '';
  if (casesBlank && popBlank) {
    return { errors: {}, result: null };
  }

  let cases = 0;
  let population = 0;

  if (casesBlank) errors.casesRaw = 'Enter number of new cases.';
  else {
    const n = Number(input.casesRaw);
    if (!Number.isFinite(n) || n < 0) {
      errors.casesRaw = 'Enter a non-negative case count.';
    } else cases = n;
  }

  if (popBlank) errors.populationRaw = 'Enter population at risk.';
  else {
    const n = Number(input.populationRaw);
    if (!Number.isFinite(n) || n < 0) {
      errors.populationRaw = 'Enter a non-negative population.';
    } else population = n;
  }

  let targetPopulation: number | null = null;
  if (input.differentPopulation) {
    if (input.targetPopulationRaw.trim() === '') {
      // Allow rate without target yet
    } else {
      const n = Number(input.targetPopulationRaw);
      if (!Number.isFinite(n) || n < 0) {
        errors.targetPopulationRaw = 'Enter a non-negative population.';
      } else targetPopulation = n;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return {
    errors: {},
    result: calculateIncidenceRate(input, {
      cases,
      population,
      targetPopulation,
    }),
  };
}
