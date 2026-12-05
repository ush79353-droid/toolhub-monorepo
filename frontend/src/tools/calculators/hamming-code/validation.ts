import {
  generateHammingResult,
  validateBinaryInput,
} from './calculation';
import type {
  HcFieldErrors,
  HammingInput,
  HammingResult,
} from './types';

const MAX_DATA = 32;
const MAX_CODE = 64;

export function evaluateHamming(input: HammingInput): {
  errors: HcFieldErrors;
  result: HammingResult | null;
} {
  const errors: HcFieldErrors = {};

  if (input.mode === 'encode') {
    const v = validateBinaryInput(input.dataBits, {
      minLen: 1,
      maxLen: MAX_DATA,
    });
    if (!v.ok) {
      errors.dataBits = v.error;
      return { errors, result: null };
    }
    const result = generateHammingResult({
      mode: 'encode',
      parity: input.parity,
      secded: input.secded,
      dataBits: v.bits,
      receivedCode: '',
    });
    return { errors, result };
  }

  const v = validateBinaryInput(input.receivedCode, {
    minLen: 3,
    maxLen: MAX_CODE,
  });
  if (!v.ok) {
    errors.receivedCode = v.error;
    return { errors, result: null };
  }

  // Body length must be m+r with valid r
  const bodyLen = input.secded ? v.bits.length - 1 : v.bits.length;
  if (input.secded && v.bits.length < 4) {
    errors.receivedCode =
      'SECDED codeword needs Hamming body plus overall parity bit.';
    return { errors, result: null };
  }
  if (bodyLen < 3) {
    errors.receivedCode = 'Codeword is too short for Hamming decoding.';
    return { errors, result: null };
  }

  const result = generateHammingResult({
    mode: input.mode,
    parity: input.parity,
    secded: input.secded,
    dataBits: '',
    receivedCode: v.bits,
  });
  return { errors, result };
}
