/**
 * Pure odd-parity engine — character-level binary ops (no Number() on messages).
 */

import type { OddParityBitResult, OddParityMode } from './types';
import { DISCLAIMER, MAX_BINARY_LENGTH, MODEL_NOTE } from './types';

export function normalizeBinaryMessage(raw: string): string {
  return raw.trim().replace(/\s+/g, '');
}

export function isBinaryMessage(message: string): boolean {
  return message.length > 0 && /^[01]+$/.test(message);
}

export function countOnes(message: string): number {
  let n = 0;
  for (let i = 0; i < message.length; i++) {
    if (message[i] === '1') n += 1;
  }
  return n;
}

/** Odd parity bit for a payload (before insertion). P = 1 if N even, else 0. */
export function generateOddParityBit(message: string): '0' | '1' {
  return countOnes(message) % 2 === 0 ? '1' : '0';
}

export function isValidOddParity(message: string): boolean {
  return countOnes(message) % 2 === 1;
}

/**
 * Insert bit at 1-based left-to-right position.
 * position = 1 → before first char; position = length+1 → append.
 */
export function insertParityBit(
  message: string,
  parityBit: '0' | '1',
  position: number
): string {
  const i = position - 1;
  return message.slice(0, i) + parityBit + message.slice(i);
}

export function extractBitAtPosition(
  message: string,
  position: number
): '0' | '1' {
  const ch = message[position - 1];
  if (ch !== '0' && ch !== '1') throw new Error('Invalid bit position');
  return ch;
}

export function removeBitAtPosition(message: string, position: number): string {
  const i = position - 1;
  return message.slice(0, i) + message.slice(i + 1);
}

export function defaultGeneratePosition(messageLength: number): number {
  return messageLength + 1;
}

export function defaultCheckPosition(messageLength: number): number {
  return messageLength;
}

export function calculateGenerate(
  message: string,
  position: number
): OddParityBitResult {
  const onesCount = countOnes(message);
  const parityBit = generateOddParityBit(message);
  const finalMessage = insertParityBit(message, parityBit, position);
  const totalOnes = countOnes(finalMessage);

  return {
    mode: 'generate',
    originalMessage: message,
    onesCount,
    parityBit,
    expectedParityBit: null,
    dataBits: null,
    position,
    finalMessage,
    totalOnes,
    isValid: true,
    statusLabel: 'Odd parity achieved',
    explanation: `Original message has ${onesCount} one${onesCount === 1 ? '' : 's'} → parity bit ${parityBit}. Inserted at position ${position}. Final message has ${totalOnes} ones (odd).`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function calculateCheck(
  message: string,
  position: number
): OddParityBitResult {
  const onesCount = countOnes(message);
  const actualParityBit = extractBitAtPosition(message, position);
  const dataBits = removeBitAtPosition(message, position);
  const expectedParityBit = generateOddParityBit(dataBits);
  const valid =
    actualParityBit === expectedParityBit && isValidOddParity(message);

  return {
    mode: 'check',
    originalMessage: message,
    onesCount,
    parityBit: actualParityBit,
    expectedParityBit,
    dataBits,
    position,
    finalMessage: message,
    totalOnes: onesCount,
    isValid: valid,
    statusLabel: valid ? 'Valid odd parity' : 'Invalid odd parity',
    explanation: valid
      ? `Data bits ${dataBits || '(empty)'} expect parity ${expectedParityBit}; bit at position ${position} is ${actualParityBit}. Total ones: ${onesCount} (odd).`
      : `Data bits ${dataBits || '(empty)'} expect parity ${expectedParityBit}, but bit at position ${position} is ${actualParityBit}. Total ones: ${onesCount}.`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: OddParityBitResult,
  pageUrl: string
): string {
  return [
    'Odd Parity Bit Calculator — Omega Calculators',
    '',
    `Mode: ${result.mode === 'generate' ? 'Generate' : 'Check'}`,
    `Message: ${result.originalMessage}`,
    `Ones count: ${result.onesCount}`,
    `Parity bit position: ${result.position}`,
    result.parityBit != null
      ? result.mode === 'generate'
        ? `Generated parity bit: ${result.parityBit}`
        : `Actual parity bit: ${result.parityBit}`
      : '',
    result.expectedParityBit != null
      ? `Expected parity bit: ${result.expectedParityBit}`
      : '',
    result.dataBits != null ? `Data bits: ${result.dataBits || '(empty)'}` : '',
    result.mode === 'generate'
      ? `Final message: ${result.finalMessage}`
      : `Received message: ${result.finalMessage}`,
    `Total ones: ${result.totalOnes}`,
    `Status: ${result.statusLabel}`,
    result.explanation,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}

export type { OddParityMode };
export { MAX_BINARY_LENGTH };
