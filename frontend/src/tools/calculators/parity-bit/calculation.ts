/**
 * Parity bit generation / verification — pure engine (no React / HTTP / Mongo).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type ParityBitResult,
  type ParityMode,
  type ParityType,
} from './types';

/** Strip whitespace only; does not alter digit order. */
export function normalizeBinaryWhitespace(raw: string): string {
  return raw.replace(/\s+/g, '');
}

export function validateBinaryInput(
  raw: string
): { binary: string } | { error: string } {
  const binary = normalizeBinaryWhitespace(raw);
  if (binary === '') {
    return { error: 'Enter a binary string of 0 and 1 digits.' };
  }
  if (!/^[01]+$/.test(binary)) {
    return {
      error:
        'Binary data may contain only 0 and 1 (spaces allowed between digits). Invalid characters were found.',
    };
  }
  return { binary };
}

export function countSetBits(binary: string): number {
  let n = 0;
  for (const ch of binary) {
    if (ch === '1') n += 1;
  }
  return n;
}

/** Even parity bit so total ones (data + P) is even. P = ones % 2 */
export function calculateEvenParity(ones: number): '0' | '1' {
  return ones % 2 === 0 ? '0' : '1';
}

/** Odd parity bit so total ones (data + P) is odd. P = 1 − (ones % 2) */
export function calculateOddParity(ones: number): '0' | '1' {
  return ones % 2 === 0 ? '1' : '0';
}

export function generateParityBit(
  ones: number,
  parity: ParityType
): '0' | '1' {
  return parity === 'even'
    ? calculateEvenParity(ones)
    : calculateOddParity(ones);
}

export function generateParityMessage(
  data: string,
  parityBit: '0' | '1'
): string {
  return `${data}${parityBit}`;
}

/**
 * Verify a full message (data + parity bit appended).
 * Valid when ones count is even (even parity) or odd (odd parity).
 */
export function verifyParity(
  message: string,
  parity: ParityType
): { valid: boolean; ones: number } {
  const ones = countSetBits(message);
  const valid = parity === 'even' ? ones % 2 === 0 : ones % 2 === 1;
  return { valid, ones };
}

export function detectParityError(
  message: string,
  parity: ParityType
): boolean {
  return !verifyParity(message, parity).valid;
}

export function convertParityBit(
  mode: ParityMode,
  parity: ParityType,
  binary: string
): ParityBitResult {
  const ones = countSetBits(binary);
  const parityLabel = parity === 'even' ? 'Even' : 'Odd';

  if (mode === 'generate') {
    const parityBit = generateParityBit(ones, parity);
    const protectedMessage = generateParityMessage(binary, parityBit);
    const onesWithParity = countSetBits(protectedMessage);
    const verify = verifyParity(protectedMessage, parity);
    const explanation = [
      `1. Count 1-bits in data: ${ones}.`,
      `2. ${parityLabel} parity requires a ${parity === 'even' ? 'even' : 'odd'} total after appending P.`,
      `3. Parity bit P = ${parityBit} (${parity === 'even' ? 'P = ones % 2' : 'P = 1 − (ones % 2)'}).`,
      `4. Protected message = data ‖ P → ${protectedMessage}.`,
      `5. Ones in protected message: ${onesWithParity} → ${verify.valid ? 'valid' : 'invalid'} ${parity} parity.`,
    ].join('\n');

    return {
      mode,
      parity,
      cleanedBinary: binary,
      onesCount: ones,
      parityBit,
      onesWithParity,
      protectedMessage,
      verifyValid: verify.valid,
      verifyStatus: verify.valid
        ? `Valid ${parity} parity.`
        : 'Parity error detected.',
      explanation,
      summaryText: [
        'Parity Bit Calculator',
        `Mode: Generate`,
        `Parity: ${parityLabel}`,
        `Data: ${binary}`,
        `Ones: ${ones}`,
        `Parity bit: ${parityBit}`,
        `Message: ${protectedMessage}`,
        `Verification: ${verify.valid ? 'Valid' : 'Error'}`,
      ].join('\n'),
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  // verify mode — entire string is the received message
  if (binary.length < 1) {
    // validated earlier
  }
  const { valid, ones: onesMsg } = verifyParity(binary, parity);
  const assumedParityBit = binary.slice(-1) as '0' | '1';
  const dataPart = binary.slice(0, -1);
  const explanation = [
    `1. Received message: ${binary}.`,
    `2. Count 1-bits: ${onesMsg}.`,
    `3. ${parityLabel} parity expects an ${parity === 'even' ? 'even' : 'odd'} count.`,
    `4. Status: ${valid ? 'Valid parity — no odd-numbered flip detected.' : 'Parity error detected — odd-numbered bit flips (or wrong scheme).'}`,
    `5. Assumed trailing parity bit: ${assumedParityBit}; data portion: ${dataPart || '(empty)'}.`,
  ].join('\n');

  return {
    mode,
    parity,
    cleanedBinary: binary,
    onesCount: onesMsg,
    parityBit: assumedParityBit,
    onesWithParity: onesMsg,
    protectedMessage: binary,
    verifyValid: valid,
    verifyStatus: valid
      ? `Valid ${parity} parity.`
      : 'Parity error detected.',
    explanation,
    summaryText: [
      'Parity Bit Calculator',
      `Mode: Verify`,
      `Parity: ${parityLabel}`,
      `Message: ${binary}`,
      `Ones: ${onesMsg}`,
      `Status: ${valid ? 'Valid' : 'Error'}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ParityBitResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
