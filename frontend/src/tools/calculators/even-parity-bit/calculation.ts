/**
 * Pure even-parity engine — character-level binary ops (no Number() on messages).
 */

import type { EvenParityBitResult, EvenParityMode } from './types';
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

/** Even parity bit for a payload (before insertion). */
export function generateEvenParityBit(message: string): '0' | '1' {
  return countOnes(message) % 2 === 0 ? '0' : '1';
}

export function isValidEvenParity(message: string): boolean {
  return countOnes(message) % 2 === 0;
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

export function defaultGeneratePosition(messageLength: number): number {
  return messageLength + 1;
}

export function defaultCheckPosition(messageLength: number): number {
  return messageLength;
}

export function calculateGenerate(
  message: string,
  position: number
): EvenParityBitResult {
  const onesCount = countOnes(message);
  const parityBit = generateEvenParityBit(message);
  const finalMessage = insertParityBit(message, parityBit, position);
  const totalOnes = countOnes(finalMessage);

  return {
    mode: 'generate',
    originalMessage: message,
    onesCount,
    parityBit,
    position,
    finalMessage,
    totalOnes,
    isValid: true,
    statusLabel: 'Even parity achieved',
    explanation: `Original message has ${onesCount} one${onesCount === 1 ? '' : 's'} → parity bit ${parityBit}. Inserted at position ${position}. Final message has ${totalOnes} ones (even).`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function calculateCheck(
  message: string,
  position: number
): EvenParityBitResult {
  const onesCount = countOnes(message);
  const parityBit = extractBitAtPosition(message, position);
  const valid = isValidEvenParity(message);

  return {
    mode: 'check',
    originalMessage: message,
    onesCount,
    parityBit,
    position,
    finalMessage: message,
    totalOnes: onesCount,
    isValid: valid,
    statusLabel: valid ? 'Valid Even Parity' : 'Invalid Even Parity',
    explanation: valid
      ? `The total number of 1s is ${onesCount} (even). The bit at position ${position} is ${parityBit}.`
      : `The total number of 1s is ${onesCount} (odd). The bit at position ${position} is ${parityBit}. Even parity requires an even count.`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: EvenParityBitResult,
  pageUrl: string
): string {
  return [
    'Even Parity Bit Calculator — Omega Calculators',
    '',
    `Mode: ${result.mode === 'generate' ? 'Generate' : 'Check'}`,
    `Message: ${result.originalMessage}`,
    `Ones count: ${result.onesCount}`,
    `Parity bit position: ${result.position}`,
    result.parityBit != null ? `Parity bit: ${result.parityBit}` : '',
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

export type { EvenParityMode };
export { MAX_BINARY_LENGTH };
