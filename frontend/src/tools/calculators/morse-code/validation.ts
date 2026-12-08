import {
  buildMorseResult,
  validateEnglishInput,
  validateMorseInput,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type MorseCodeFieldErrors,
  type MorseCodeInput,
  type MorseCodeResult,
  type TranslationMode,
} from './types';

export function validateMorseTranslatorInputs(
  input: MorseCodeInput,
): MorseCodeFieldErrors {
  const errors: MorseCodeFieldErrors = {};
  if (!input.text.trim()) return errors;

  if (input.mode === 'english-to-morse') {
    const check = validateEnglishInput(input.text);
    if (!check.ok && check.error) errors.text = check.error;
  } else {
    const check = validateMorseInput(input.text);
    if (!check.ok && check.error) errors.text = check.error;
  }
  return errors;
}

export function evaluateMorseTranslator(input: MorseCodeInput): {
  errors: MorseCodeFieldErrors;
  result: MorseCodeResult | null;
  incomplete: boolean;
} {
  const errors = validateMorseTranslatorInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }
  if (!input.text.trim()) {
    return { errors, result: null, incomplete: true };
  }

  const result = buildMorseResult({ mode: input.mode, text: input.text });
  if (!result) {
    return {
      errors: { form: 'Unable to translate.' },
      result: null,
      incomplete: false,
    };
  }
  return { errors: {}, result, incomplete: false };
}

export function applyMorseEdit(
  prev: MorseCodeInput,
  patch: Partial<MorseCodeInput>,
): MorseCodeInput {
  if (patch.mode != null && patch.mode !== prev.mode) {
    // Switch mode without silently reinterpreting the same string.
    return {
      ...prev,
      mode: patch.mode,
      text: '',
      ...('playbackSpeed' in patch ? { playbackSpeed: patch.playbackSpeed } : {}),
    };
  }
  return { ...prev, ...patch };
}

export function changeTranslationMode(
  prev: MorseCodeInput,
  mode: TranslationMode,
  swapOutputAsInput?: string,
): MorseCodeInput {
  if (swapOutputAsInput != null) {
    return { ...prev, mode, text: swapOutputAsInput };
  }
  return applyMorseEdit(prev, { mode });
}

export function resetMorseTranslator(): MorseCodeInput {
  return createDefaultInput();
}

export function clearMorseTranslator(
  mode: TranslationMode = 'english-to-morse',
): MorseCodeInput {
  return createBlankInput(mode);
}
