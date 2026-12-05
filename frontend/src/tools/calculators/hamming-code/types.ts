/**
 * Hamming Code Calculator — types and defaults.
 * Positions are 1-based in the displayed codeword (left = position 1).
 */

export type HammingMode = 'encode' | 'detect' | 'decode';
export type ParityType = 'even' | 'odd';

export const MODE_OPTIONS: readonly { value: HammingMode; label: string }[] = [
  { value: 'encode', label: 'Encode binary data' },
  { value: 'detect', label: 'Detect and correct errors' },
  { value: 'decode', label: 'Decode received Hamming Code' },
];

export interface HammingInput {
  mode: HammingMode;
  parity: ParityType;
  /** Encode mode — data bits */
  dataBits: string;
  /** Detect / decode — received codeword */
  receivedCode: string;
  /** Include overall parity (SECDED) */
  secded: boolean;
}

export interface BitCell {
  position: number;
  type: 'parity' | 'data' | 'overall';
  label: string;
  bit: '0' | '1';
  isError?: boolean;
  isCorrected?: boolean;
}

export type SecdedStatus =
  | 'no-error'
  | 'single-corrected'
  | 'double-detected'
  | 'overall-parity-error'
  | 'n/a';

export interface HammingResult {
  mode: HammingMode;
  parity: ParityType;
  secded: boolean;
  dataBits: string;
  parityBitCount: number;
  parityPositions: number[];
  encodedCode: string;
  receivedCode: string;
  syndromeBits: string;
  syndromeDecimal: number;
  errorDetected: boolean;
  errorPosition: number | null;
  correctedCode: string;
  extractedData: string;
  secdedStatus: SecdedStatus;
  cells: BitCell[];
  breakdownText: string;
  statusLabel: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type HcFieldErrors = {
  dataBits?: string;
  receivedCode?: string;
  form?: string;
};

export const GUIDANCE_NOTE =
  'Encode data with Hamming parity bits, or paste a received codeword to compute the syndrome and correct a single-bit error. Enable SECDED for an overall parity bit.';

export const MODEL_NOTE =
  'Standard Hamming corrects single-bit errors. SECDED adds overall parity for double-error detection. Positions are 1-based from the left.';

export const DISCLAIMER =
  'Educational binary coding tool. Ordinary Hamming Code does not reliably correct arbitrary multi-bit errors.';

/** Fixture: encode 1011 even → 0110011 */
export function createEmptyInput(): HammingInput {
  return {
    mode: 'encode',
    parity: 'even',
    dataBits: '1011',
    receivedCode: '',
    secded: false,
  };
}

export function createBlankInput(): HammingInput {
  return {
    mode: 'encode',
    parity: 'even',
    dataBits: '',
    receivedCode: '',
    secded: false,
  };
}
