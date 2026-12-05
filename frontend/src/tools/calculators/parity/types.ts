/**
 * Parity Calculator — Mathematics (even/odd integer) vs Computer Science (1-bit count).
 */

export type ParityType = 'mathematics' | 'computer-science';
export type NumberBase = '10' | '2';
export type ParityLabel = 'Even' | 'Odd';

export const MAX_BINARY_LENGTH = 4096;
export const MAX_DECIMAL_DIGITS = 1000;

export const MODEL_NOTE =
  'Mathematics mode: integer even/odd via n mod 2 (BigInt-safe, including negatives; 0 is even). Computer Science mode: parity of the count of 1 bits in the binary representation—not the same as the integer’s even/odd value. Binary input preserves leading zeros; decimal CS mode converts |n| to binary with BigInt.';

export const DISCLAIMER =
  'Educational parity helper only. Binary bit-count parity is unrelated to generating/checking a parity bit for transmission (see Even/Odd Parity Bit Calculators).';

export interface ParityInput {
  parityType: ParityType;
  numberBase: NumberBase;
  number: string;
}

export interface ParityResult {
  parityType: ParityType;
  numberBase: NumberBase;
  inputDisplay: string;
  binaryRepresentation: string | null;
  onesCount: number | null;
  remainder: number | null;
  parity: ParityLabel;
  statusLabel: string;
  explanation: string;
  modelNote: string;
  disclaimer: string;
}

export type ParityFieldErrors = {
  form?: string;
  number?: string;
};

export function createEmptyInput(): ParityInput {
  return {
    parityType: 'mathematics',
    numberBase: '10',
    number: '',
  };
}

export function createBlankInput(): ParityInput {
  return createEmptyInput();
}
