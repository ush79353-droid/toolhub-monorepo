import { calculateGuineaPigAge } from './calculation';
import type {
  GuineaPigAgeFieldErrors,
  GuineaPigAgeInput,
  GuineaPigAgeResult,
} from './types';

export interface GuineaPigAgeValidation {
  isValid: boolean;
  errors: GuineaPigAgeFieldErrors;
  result: GuineaPigAgeResult | null;
}

export function validateGuineaPigAgeInput(
  input: GuineaPigAgeInput,
): GuineaPigAgeValidation {
  const cleaned = input.pigAge.trim().replace(/,/g, '');
  if (cleaned === '') return { isValid: false, errors: {}, result: null };
  const raw = Number(cleaned);
  if (!Number.isFinite(raw) || raw < 0) {
    return {
      isValid: false,
      errors: { pigAge: 'Enter a non-negative age.' },
      result: null,
    };
  }
  const pigAgeYears = input.unit === 'months' ? raw / 12 : raw;
  try {
    const result = calculateGuineaPigAge({ pigAgeYears });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
