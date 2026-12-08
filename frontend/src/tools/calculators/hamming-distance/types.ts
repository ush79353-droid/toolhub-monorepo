/**
 * Hamming Distance Calculator — binary strings or non-negative decimals.
 */

export type InputSystem = 'binary' | 'decimal';

export const MAX_BINARY_BITS = 16;

/** Inclusive max for decimal mode (safe integer). */
export const MAX_DECIMAL = Number.MAX_SAFE_INTEGER;

export const MODEL_NOTE =
  'Binary mode compares equal-length bit strings as typed (no padding). Decimal mode converts each integer to binary, pads the shorter with leading zeros to equal width, then counts differing bits. Educational coding-theory helper.';

export const DISCLAIMER =
  'Educational estimate for equal-length string / bit Hamming distance. Not a full error-correcting-code suite.';

export const GUIDANCE_NOTE =
  'Choose binary or decimal, enter two messages, and the Hamming distance updates when both inputs are valid.';

export const EMPTY_RESULT_MESSAGE =
  'Enter two valid messages in the selected input system to calculate Hamming distance.';

export interface HammingDistanceInput {
  inputSystem: InputSystem;
  message1: string;
  message2: string;
}

export interface HammingDistanceResult {
  inputSystem: InputSystem;
  message1: string;
  message2: string;
  binaryMessage1: string;
  binaryMessage2: string;
  distance: number;
  differingPositions: number[];
  comparedBits: number;
  summaryText: string;
  breakdownText: string;
  explanation: string;
}

export interface HammingDistanceFieldErrors {
  form?: string;
  message1?: string;
  message2?: string;
}

export function createDefaultInput(): HammingDistanceInput {
  return {
    inputSystem: 'binary',
    message1: '1011101',
    message2: '1001001',
  };
}

export function createEmptyInput(): HammingDistanceInput {
  return createDefaultInput();
}

export function createBlankInput(
  inputSystem: InputSystem = 'binary',
): HammingDistanceInput {
  return {
    inputSystem,
    message1: '',
    message2: '',
  };
}
