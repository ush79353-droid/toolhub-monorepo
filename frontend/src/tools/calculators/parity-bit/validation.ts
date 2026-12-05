import { convertParityBit, validateBinaryInput } from './calculation';
import type {
  ParityBitInput,
  ParityBitResult,
  PbFieldErrors,
} from './types';

export function evaluateParityBit(input: ParityBitInput): {
  errors: PbFieldErrors;
  result: ParityBitResult | null;
} {
  const errors: PbFieldErrors = {};
  const stripped = input.binary.replace(/\s+/g, '');

  if (stripped === '') {
    return { errors, result: null };
  }

  const validated = validateBinaryInput(input.binary);
  if ('error' in validated) {
    errors.binary = validated.error;
    return { errors, result: null };
  }

  return {
    errors,
    result: convertParityBit(input.mode, input.parity, validated.binary),
  };
}
