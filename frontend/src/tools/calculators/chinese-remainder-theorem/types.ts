/**
 * Chinese Remainder Theorem Calculator — systems of modular congruences.
 */

export const MODEL_NOTE =
  'Enter remainders aᵢ and positive moduli mᵢ. Classical CRT applies when moduli are pairwise coprime; otherwise generalized CRT checks gcd compatibility.';

export const DISCLAIMER =
  'Educational modular-arithmetic helper. Uses exact BigInt arithmetic. Solutions are unique modulo the product (classical) or LCM (generalized compatible case).';

export const MIN_CONGRUENCES = 2;
export const MAX_CONGRUENCES = 10;

export interface CongruenceRow {
  id: string;
  remainder: string;
  modulus: string;
}

export interface CrtInput {
  count: string;
  rows: CongruenceRow[];
}

export interface CrtVerification {
  congruence: string;
  remainder: string;
  ok: boolean;
}

export interface CrtResult {
  method: 'classical' | 'generalized';
  compatible: boolean;
  solution: string; // smallest nonnegative
  modulus: string; // combined modulus
  primaryResult: string;
  generalSolution: string;
  pairwiseCoprime: boolean;
  congruenceCount: number;
  normalizedCongruences: readonly string[];
  steps: readonly string[];
  verification: readonly CrtVerification[];
  secondaryLines: readonly string[];
  explanation: string;
  incongruentMessage?: string;
}

export type CrtFieldErrors = {
  form?: string;
  count?: string;
  rows?: string;
};

let rowSeq = 0;
export function nextRowId(): string {
  rowSeq += 1;
  return `crt-row-${rowSeq}`;
}

export function makeRow(
  remainder = '',
  modulus = '',
): CongruenceRow {
  return { id: nextRowId(), remainder, modulus };
}

export function resizeRows(
  rows: CongruenceRow[],
  count: number,
): CongruenceRow[] {
  const next = rows.slice(0, count);
  while (next.length < count) {
    next.push(makeRow());
  }
  return next;
}

export function createDefaultInput(): CrtInput {
  return {
    count: '2',
    rows: [makeRow('2', '3'), makeRow('3', '5')],
  };
}

export function createBlankInput(): CrtInput {
  return {
    count: '2',
    rows: [makeRow(), makeRow()],
  };
}
