/**
 * Even Parity Bit — generate or check even parity on binary messages.
 * Position uses 1-based left-to-right indexing.
 */

export type EvenParityMode = 'generate' | 'check';

export const MAX_BINARY_LENGTH = 4096;

export const MODEL_NOTE =
  'Even parity: parity bit = (count of 1s) MOD 2 so the final message has an even number of 1s. Positions are 1-based from the left (1 = first character). Empty position defaults to append (length+1 in Generate; last bit in Check). Character counting only—binary strings are never coerced to JS numbers.';

export const DISCLAIMER =
  'Educational parity helper only. Valid even parity detects an odd number of bit flips but cannot prove a message is error-free—an even number of flips can preserve parity.';

export interface EvenParityBitInput {
  mode: EvenParityMode;
  message: string;
  /** 1-based left-to-right; empty → default (append / last). */
  position: string;
}

export interface EvenParityBitResult {
  mode: EvenParityMode;
  originalMessage: string;
  onesCount: number;
  parityBit: '0' | '1' | null;
  position: number;
  finalMessage: string;
  totalOnes: number;
  isValid: boolean | null;
  statusLabel: string;
  explanation: string;
  modelNote: string;
  disclaimer: string;
}

export type EvenParityBitFieldErrors = {
  form?: string;
  message?: string;
  position?: string;
};

export function createEmptyInput(): EvenParityBitInput {
  return {
    mode: 'generate',
    message: '',
    position: '',
  };
}

export function createBlankInput(): EvenParityBitInput {
  return createEmptyInput();
}
