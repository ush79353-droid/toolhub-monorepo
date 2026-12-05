/**
 * Pure parity engine — math even/odd (BigInt) vs CS 1-bit count (string/BigInt).
 */

import type { NumberBase, ParityLabel, ParityResult, ParityType } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export function countOnes(binary: string): number {
  let n = 0;
  for (let i = 0; i < binary.length; i++) {
    if (binary[i] === '1') n += 1;
  }
  return n;
}

export function isBinaryDigits(raw: string): boolean {
  return raw.length > 0 && /^[01]+$/.test(raw);
}

/** Integer string: optional leading -, digits only (no fraction). */
export function isDecimalIntegerString(raw: string): boolean {
  return /^-?\d+$/.test(raw) && raw !== '-' && raw !== '';
}

export function parseDecimalInteger(raw: string): bigint | null {
  const t = raw.trim();
  if (!isDecimalIntegerString(t)) return null;
  try {
    return BigInt(t);
  } catch {
    return null;
  }
}

/** Absolute value → binary bits (no leading zeros except for 0). */
export function decimalAbsToBinary(n: bigint): string {
  const a = n < 0n ? -n : n;
  return a.toString(2);
}

/** Mathematical even/odd for any BigInt (JS: (-8n)%2n===0n, (-7n)%2n===-1n). */
export function mathematicalParity(n: bigint): {
  parity: ParityLabel;
  remainder: 0 | 1;
} {
  const rem = n % 2n;
  if (rem === 0n) return { parity: 'Even', remainder: 0 };
  return { parity: 'Odd', remainder: 1 };
}

export function computerScienceParityFromBinary(binary: string): {
  onesCount: number;
  parity: ParityLabel;
  onesMod2: 0 | 1;
} {
  const onesCount = countOnes(binary);
  const onesMod2 = (onesCount % 2 === 0 ? 0 : 1) as 0 | 1;
  return {
    onesCount,
    onesMod2,
    parity: onesMod2 === 0 ? 'Even' : 'Odd',
  };
}

export function calculateMathematicsParity(args: {
  numberBase: NumberBase;
  raw: string;
  value: bigint;
}): ParityResult {
  const { numberBase, raw, value } = args;
  const { parity, remainder } = mathematicalParity(value);
  return {
    parityType: 'mathematics',
    numberBase,
    inputDisplay: raw,
    binaryRepresentation: null,
    onesCount: null,
    remainder,
    parity,
    statusLabel: parity,
    explanation: `${raw} mod 2 = ${remainder} → ${parity}.`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function calculateComputerScienceParity(args: {
  numberBase: NumberBase;
  raw: string;
  binary: string;
}): ParityResult {
  const { numberBase, raw, binary } = args;
  const { onesCount, onesMod2, parity } =
    computerScienceParityFromBinary(binary);
  return {
    parityType: 'computer-science',
    numberBase,
    inputDisplay: raw,
    binaryRepresentation: binary,
    onesCount,
    remainder: onesMod2,
    parity,
    statusLabel: `${parity} parity`,
    explanation: `Binary ${binary} has ${onesCount} one${onesCount === 1 ? '' : 's'} → ${parity} parity (${onesCount} mod 2 = ${onesMod2}).`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ParityResult,
  pageUrl: string
): string {
  const lines = [
    'Parity Calculator — Omega Calculators',
    '',
    `Type: ${result.parityType === 'mathematics' ? 'Mathematics' : 'Computer Science'}`,
    `Number base: ${result.numberBase}`,
    `Number: ${result.inputDisplay}`,
  ];
  if (result.binaryRepresentation != null) {
    lines.push(`Binary: ${result.binaryRepresentation}`);
  }
  if (result.onesCount != null) {
    lines.push(`Number of 1 bits: ${result.onesCount}`);
  }
  if (result.remainder != null && result.parityType === 'mathematics') {
    lines.push(`Remainder (n mod 2): ${result.remainder}`);
  }
  lines.push(
    `Result: ${result.statusLabel}`,
    result.explanation,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl
  );
  return lines.join('\n');
}

export type { ParityType, NumberBase, ParityLabel };
