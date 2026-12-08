/**
 * Hamming Distance Calculator — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MAX_BINARY_BITS,
  MAX_DECIMAL,
  MODEL_NOTE,
  type HammingDistanceResult,
  type InputSystem,
} from './types';

export { DISCLAIMER, MODEL_NOTE, MAX_BINARY_BITS, MAX_DECIMAL };

export function validateBinaryInput(raw: string): {
  ok: boolean;
  value: string | null;
  error?: string;
} {
  const t = raw.trim();
  if (!t) return { ok: false, value: null };
  if (!/^[01]+$/.test(t)) {
    return {
      ok: false,
      value: null,
      error: 'Binary input may contain only 0 and 1.',
    };
  }
  if (t.length > MAX_BINARY_BITS) {
    return {
      ok: false,
      value: null,
      error: `Binary input may be at most ${MAX_BINARY_BITS} bits.`,
    };
  }
  return { ok: true, value: t };
}

export function validateDecimalInput(raw: string): {
  ok: boolean;
  value: bigint | null;
  error?: string;
} {
  const t = raw.trim();
  if (!t) return { ok: false, value: null };
  if (/^-/.test(t)) {
    return {
      ok: false,
      value: null,
      error: 'Negative values are not supported.',
    };
  }
  if (!/^\d+$/.test(t)) {
    return {
      ok: false,
      value: null,
      error: 'Enter a non-negative whole number (no decimals).',
    };
  }
  let n: bigint;
  try {
    n = BigInt(t);
  } catch {
    return {
      ok: false,
      value: null,
      error: 'Enter a valid non-negative integer.',
    };
  }
  if (n > BigInt(MAX_DECIMAL)) {
    return {
      ok: false,
      value: null,
      error: `Decimal values must be ≤ ${MAX_DECIMAL} (safe integer limit).`,
    };
  }
  return { ok: true, value: n };
}

/** Minimal binary without leading zeros, except 0 → "0". */
export function convertDecimalToBinary(value: bigint): string {
  if (value < 0n) throw new RangeError('Negative values are not supported.');
  return value.toString(2);
}

/**
 * Pad both binary strings with leading zeros to equal width (max length).
 * Used only in decimal mode after conversion — never for binary-mode user strings.
 */
export function normalizeBinaryStrings(
  a: string,
  b: string,
): { a: string; b: string; width: number } {
  if (!/^[01]+$/.test(a) || !/^[01]+$/.test(b)) {
    throw new Error('normalizeBinaryStrings requires binary digits only.');
  }
  const width = Math.max(a.length, b.length);
  return {
    a: a.padStart(width, '0'),
    b: b.padStart(width, '0'),
    width,
  };
}

export function getDifferingBitPositions(a: string, b: string): number[] {
  if (a.length !== b.length) {
    throw new Error('Strings must have equal length.');
  }
  const positions: number[] = [];
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) positions.push(i + 1); // 1-based for display
  }
  return positions;
}

export function calculateBinaryHammingDistance(
  a: string,
  b: string,
): { distance: number; positions: number[] } | null {
  if (a.length !== b.length) return null;
  if (!/^[01]+$/.test(a) || !/^[01]+$/.test(b)) return null;
  const positions = getDifferingBitPositions(a, b);
  return { distance: positions.length, positions };
}

export function calculateDecimalHammingDistance(
  a: bigint,
  b: bigint,
): {
  distance: number;
  positions: number[];
  binaryA: string;
  binaryB: string;
  comparedBits: number;
} | null {
  if (a < 0n || b < 0n) return null;
  const rawA = convertDecimalToBinary(a);
  const rawB = convertDecimalToBinary(b);
  const { a: binA, b: binB, width } = normalizeBinaryStrings(rawA, rawB);
  const positions = getDifferingBitPositions(binA, binB);
  return {
    distance: positions.length,
    positions,
    binaryA: binA,
    binaryB: binB,
    comparedBits: width,
  };
}

export function calculateHammingDistance(args: {
  inputSystem: InputSystem;
  message1: string;
  message2: string;
}): HammingDistanceResult | null {
  if (args.inputSystem === 'binary') {
    const v1 = validateBinaryInput(args.message1);
    const v2 = validateBinaryInput(args.message2);
    if (!v1.ok || !v2.ok || v1.value == null || v2.value == null) return null;
    if (v1.value.length !== v2.value.length) return null;
    const calc = calculateBinaryHammingDistance(v1.value, v2.value);
    if (!calc) return null;
    return formatHammingResult({
      inputSystem: 'binary',
      message1: v1.value,
      message2: v2.value,
      binaryMessage1: v1.value,
      binaryMessage2: v2.value,
      distance: calc.distance,
      differingPositions: calc.positions,
      comparedBits: v1.value.length,
    });
  }

  const d1 = validateDecimalInput(args.message1);
  const d2 = validateDecimalInput(args.message2);
  if (!d1.ok || !d2.ok || d1.value == null || d2.value == null) return null;
  const calc = calculateDecimalHammingDistance(d1.value, d2.value);
  if (!calc) return null;
  return formatHammingResult({
    inputSystem: 'decimal',
    message1: d1.value.toString(10),
    message2: d2.value.toString(10),
    binaryMessage1: calc.binaryA,
    binaryMessage2: calc.binaryB,
    distance: calc.distance,
    differingPositions: calc.positions,
    comparedBits: calc.comparedBits,
  });
}

export function formatHammingResult(args: {
  inputSystem: InputSystem;
  message1: string;
  message2: string;
  binaryMessage1: string;
  binaryMessage2: string;
  distance: number;
  differingPositions: number[];
  comparedBits: number;
}): HammingDistanceResult {
  const posLabel =
    args.differingPositions.length > 0
      ? args.differingPositions.join(', ')
      : 'none';
  const breakdownText = [
    `Input system = ${args.inputSystem}`,
    `Message 1 = ${args.message1}`,
    `Message 2 = ${args.message2}`,
    `Binary 1 = ${args.binaryMessage1}`,
    `Binary 2 = ${args.binaryMessage2}`,
    `Compared bits = ${args.comparedBits}`,
    `Differing positions (1-based) = ${posLabel}`,
    `Hamming distance = ${args.distance}`,
  ].join('\n');

  return {
    ...args,
    summaryText: `Hamming distance ${args.distance}`,
    breakdownText,
    explanation: `Compared ${args.comparedBits} bit(s); ${args.distance} differ at position(s) ${posLabel}.`,
  };
}

export function formatResultSummary(
  result: HammingDistanceResult,
  pageUrl: string,
): string {
  return [result.summaryText, result.breakdownText, pageUrl].join('\n');
}

export function shareHammingResult(
  result: HammingDistanceResult,
  pageUrl: string,
): string {
  return formatResultSummary(result, pageUrl);
}
