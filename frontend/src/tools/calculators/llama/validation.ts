import { calculateLlama } from './calculation';
import type { LlamaFieldErrors, LlamaInput, LlamaResult } from './types';

export interface LlamaValidation {
  isValid: boolean;
  errors: LlamaFieldErrors;
  result: LlamaResult | null;
  syncedInput: LlamaInput | null;
}

export function validateLlamaInput(input: LlamaInput): LlamaValidation {
  const primary =
    input.lastEdited === 'dueDate'
      ? input.dueDate.trim()
      : input.matingDate.trim();
  if (!primary) {
    return { isValid: false, errors: {}, result: null, syncedInput: null };
  }

  try {
    const result = calculateLlama({
      matingDate: input.matingDate,
      dueDate: input.dueDate,
      lastEdited: input.lastEdited,
    });
    return {
      isValid: true,
      errors: {},
      result,
      syncedInput: {
        matingDate: result.matingDateIso,
        dueDate: result.dueDateIso,
        lastEdited: input.lastEdited,
      },
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not calculate.';
    const field = input.lastEdited === 'dueDate' ? 'dueDate' : 'matingDate';
    return {
      isValid: false,
      errors: { [field]: message },
      result: null,
      syncedInput: null,
    };
  }
}
