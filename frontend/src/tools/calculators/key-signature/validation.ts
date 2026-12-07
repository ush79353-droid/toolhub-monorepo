import { calculateKeySignature } from './calculation';
import { getKey, TONIC_OPTIONS } from './data';
import type {
  KeyId,
  KeySignatureFieldErrors,
  KeySignatureInput,
  KeySignatureResult,
} from './types';

function parseCount(raw: string): number | null {
  const t = raw.trim();
  if (!/^\d+$/.test(t)) return null;
  const n = Number.parseInt(t, 10);
  if (!Number.isInteger(n)) return null;
  return n;
}

function isKnownKeyId(id: string): id is KeyId {
  try {
    getKey(id as KeyId);
    return true;
  } catch {
    return false;
  }
}

export function validateKeySignatureInput(
  input: KeySignatureInput,
): KeySignatureFieldErrors {
  const errors: KeySignatureFieldErrors = {};

  if (input.calcMode === 'from-sharps') {
    const n = parseCount(input.sharpCount);
    if (n === null || n < 0 || n > 7) {
      errors.sharpCount = 'Enter an integer from 0 to 7.';
    }
  }

  if (input.calcMode === 'from-flats') {
    const n = parseCount(input.flatCount);
    if (n === null || n < 0 || n > 7) {
      errors.flatCount = 'Enter an integer from 0 to 7.';
    }
  }

  const needsKey =
    input.calcMode === 'from-key' ||
    input.calcMode === 'relative' ||
    input.calcMode === 'parallel' ||
    input.calcMode === 'enharmonic';

  if (needsKey) {
    const isTonic = TONIC_OPTIONS.some((o) => o.id === input.keyId);
    if (!isTonic && !isKnownKeyId(input.keyId)) {
      errors.keyId = 'Select a musical key.';
    }
  }

  return errors;
}

export function hasKeySignatureErrors(errors: KeySignatureFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function evaluateKeySignature(input: KeySignatureInput): {
  errors: KeySignatureFieldErrors;
  result: KeySignatureResult | null;
} {
  const errors = validateKeySignatureInput(input);
  if (hasKeySignatureErrors(errors)) {
    return { errors, result: null };
  }
  try {
    return { errors, result: calculateKeySignature(input) };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Calculation failed.',
      },
      result: null,
    };
  }
}
