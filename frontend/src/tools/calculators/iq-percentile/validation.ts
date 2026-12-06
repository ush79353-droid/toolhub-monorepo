import {
  IQ_SCORE_MAX,
  IQ_SCORE_MIN,
  calculateIqPercentile,
  type IqStandardDeviation,
} from './calculation';
import type {
  IqPercentileFieldErrors,
  IqPercentileInput,
  IqPercentileResult,
} from './types';

const SD_VALUES: readonly IqStandardDeviation[] = [15, 16];

export interface IqPercentileValidation {
  isValid: boolean;
  errors: IqPercentileFieldErrors;
  result: IqPercentileResult | null;
}

function parseIq(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, '');
  if (!cleaned) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

export function collectFieldErrors(input: IqPercentileInput): IqPercentileFieldErrors {
  const errors: IqPercentileFieldErrors = {};

  if (!SD_VALUES.includes(input.standardDeviation)) {
    errors.form = 'Select a standard deviation.';
  }

  const iq = parseIq(input.iqScore);
  if (input.iqScore.trim() === '') {
    errors.iqScore = 'Enter an IQ score.';
  } else if (iq == null) {
    errors.iqScore = 'Enter a valid number.';
  } else if (iq < IQ_SCORE_MIN || iq > IQ_SCORE_MAX) {
    errors.iqScore = `IQ must be between ${IQ_SCORE_MIN} and ${IQ_SCORE_MAX}.`;
  }

  return errors;
}

export function hasFieldErrors(errors: IqPercentileFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function validateIqPercentileInput(
  input: IqPercentileInput,
): IqPercentileValidation {
  const errors = collectFieldErrors(input);
  if (hasFieldErrors(errors)) {
    return { isValid: false, errors, result: null };
  }

  const iq = parseIq(input.iqScore)!;
  try {
    const result = calculateIqPercentile({
      iqScore: iq,
      standardDeviation: input.standardDeviation,
    });
    return { isValid: true, errors: {}, result };
  } catch {
    return {
      isValid: false,
      errors: { form: 'Unable to compute percentile with these inputs.' },
      result: null,
    };
  }
}