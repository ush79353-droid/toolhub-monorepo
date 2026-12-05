/**
 * Odd Parity Bit — generate or check odd parity on binary messages.
 * Position uses 1-based left-to-right indexing (matches Even Parity Bit Calculator).
 */

export type OddParityMode = 'generate' | 'check';

export const MAX_BINARY_LENGTH = 4096;

export const MODEL_NOTE =
  'Odd parity: parity bit = 1 − ((count of 1s) MOD 2) so the final message has an odd number of 1s. Positions are 1-based from the left (1 = first character). Empty position defaults to append (length+1 in Generate; last bit in Check). Character counting only—binary strings are never coerced to JS numbers.';

export const DISCLAIMER =
  'Educational parity helper only. Valid odd parity detects an odd number of bit flips but cannot prove a message is error-free—an even number of flips can preserve parity. A basic parity bit does not identify or correct the corrupted bit.';

export interface OddParityBitInput {
  mode: OddParityMode;
  message: string;
  /** 1-based left-to-right; empty → default (append / last). */
  position: string;
}

export interface OddParityBitResult {
  mode: OddParityMode;
  originalMessage: string;
  onesCount: number;
  parityBit: '0' | '1' | null;
  /** Check mode: expected parity from data bits alone. */
  expectedParityBit: '0' | '1' | null;
  /** Check mode: message with the parity-position bit removed. */
  dataBits: string | null;
  position: number;
  finalMessage: string;
  totalOnes: number;
  isValid: boolean | null;
  statusLabel: string;
  explanation: string;
  modelNote: string;
  disclaimer: string;
}

export type OddParityBitFieldErrors = {
  form?: string;
  message?: string;
  position?: string;
};

export function createEmptyInput(): OddParityBitInput {
  return {
    mode: 'generate',
    message: '',
    position: '',
  };
}

export function createBlankInput(): OddParityBitInput {
  return createEmptyInput();
}
