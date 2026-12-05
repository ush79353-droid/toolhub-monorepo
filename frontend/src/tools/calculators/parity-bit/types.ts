/**
 * Parity Bit Calculator — even/odd parity generation and verification.
 */

export const MODEL_NOTE =
  'Single parity detects any odd number of bit flips. It cannot locate the bad bit or guarantee detection of even-numbered multi-bit errors.';

export const DISCLAIMER =
  'Educational parity tool. Stronger schemes (CRC, checksums, Hamming/SECDED) are needed when you must locate or correct errors.';

export const GUIDANCE_NOTE =
  'Enter binary data (0/1), pick even or odd parity, and read the parity bit plus protected message. Use verify mode to check a received string. Default: even · 1011001.';

export type ParityType = 'even' | 'odd';

export type ParityMode = 'generate' | 'verify';

export interface ParityBitInput {
  mode: ParityMode;
  parity: ParityType;
  /** Generate: data bits only. Verify: full message including parity bit. */
  binary: string;
}

export interface ParityBitResult {
  mode: ParityMode;
  parity: ParityType;
  cleanedBinary: string;
  onesCount: number;
  parityBit: '0' | '1' | null;
  onesWithParity: number | null;
  protectedMessage: string | null;
  verifyValid: boolean | null;
  verifyStatus: string;
  explanation: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type PbFieldErrors = {
  form?: string;
  binary?: string;
};

export function createEmptyInput(): ParityBitInput {
  return {
    mode: 'generate',
    parity: 'even',
    binary: '1011001',
  };
}

export function createBlankInput(): ParityBitInput {
  return {
    mode: 'generate',
    parity: 'even',
    binary: '',
  };
}
