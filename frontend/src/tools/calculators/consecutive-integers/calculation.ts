/**
 * Consecutive integers — pure integer sequence engine.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type CiMode,
  type CiResult,
  type CiSequenceKind,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const MAX_ABS = 1e12;
const MAX_COUNT = 500;

export function parseInteger(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^-?\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || !Number.isInteger(n)) return null;
  if (Math.abs(n) > MAX_ABS) return null;
  return n;
}

export function parsePositiveCount(raw: string): number | null {
  const n = parseInteger(raw);
  if (n == null || n < 1 || n > MAX_COUNT) return null;
  return n;
}

export function isEven(n: number): boolean {
  return n % 2 === 0;
}

export function isOdd(n: number): boolean {
  return n % 2 !== 0;
}

export function generateSequence(
  start: number,
  count: number,
  step: number,
): number[] {
  const out: number[] = [];
  for (let i = 0; i < count; i++) {
    out.push(start + i * step);
  }
  return out;
}

export function sequenceSum(seq: readonly number[]): number {
  return seq.reduce((s, v) => s + v, 0);
}

export function sequenceAverage(seq: readonly number[]): number {
  if (seq.length === 0) return 0;
  return sequenceSum(seq) / seq.length;
}

/** Sum of k consecutive integers starting at n (step 1). */
export function sumConsecutive(n: number, k: number): number {
  return (k * (2 * n + k - 1)) / 2;
}

/** Sum of k consecutive even/odd integers starting at n (step 2): k(n+k-1). */
export function sumStepTwo(n: number, k: number): number {
  return k * (n + k - 1);
}

/** Starting n for k consecutive integers summing to S. */
export function startFromSumInteger(S: number, k: number): number | null {
  const num = 2 * S - k * (k - 1);
  if (num % (2 * k) !== 0) return null;
  return num / (2 * k);
}

/** Starting n for k consecutive even/odd (step 2) summing to S: n = S/k − (k−1). */
export function startFromSumStepTwo(S: number, k: number): number | null {
  if (S % k !== 0) return null;
  return S / k - (k - 1);
}

export function formatSequence(seq: readonly number[], maxShow = 40): string {
  if (seq.length <= maxShow) return seq.join(', ');
  const head = seq.slice(0, 12).join(', ');
  const tail = seq.slice(-8).join(', ');
  return `${head}, …, ${tail}`;
}

function kindForMode(mode: CiMode, fromSumKind: CiSequenceKind): CiSequenceKind {
  if (mode === 'even') return 'even';
  if (mode === 'odd') return 'odd';
  if (mode === 'fromSum') return fromSumKind;
  return 'integer';
}

function stepForKind(kind: CiSequenceKind): number {
  return kind === 'integer' ? 1 : 2;
}

function buildFromSequence(
  mode: CiMode,
  kind: CiSequenceKind,
  seq: number[],
  steps: string[],
  explanation: string,
): CiResult {
  const start = seq[0]!;
  const end = seq[seq.length - 1]!;
  const count = seq.length;
  const sum = sequenceSum(seq);
  const average = sequenceAverage(seq);
  const d = stepForKind(kind);
  const formattedSequence = formatSequence(seq);

  return {
    mode,
    kind,
    start,
    end,
    count,
    commonDifference: d,
    sequence: seq,
    sum,
    average,
    formattedSequence,
    primaryResult: formattedSequence,
    steps,
    secondaryLines: [
      `Starting integer: ${start}`,
      `Ending integer: ${end}`,
      `Number of integers: ${count}`,
      `Sequence: ${formattedSequence}`,
      `Sum: ${sum}`,
      `Average: ${average}`,
      `Common difference: d = ${d}`,
    ],
    explanation,
  };
}

export function buildGenerateResult(
  mode: CiMode,
  kind: CiSequenceKind,
  start: number,
  count: number,
): CiResult {
  const step = stepForKind(kind);
  const seq = generateSequence(start, count, step);
  const sum = sequenceSum(seq);
  const avg = sequenceAverage(seq);
  const end = seq[seq.length - 1]!;

  const steps = [
    `Step 1 — Starting integer: n = ${start}`,
    `Step 2 — Number of terms: k = ${count}`,
    `Step 3 — Common difference: d = ${step}`,
    `Step 4 — Sequence: ${formatSequence(seq)}`,
    `Step 5 — Sum S = ${sum}`,
    `Step 6 — Average = ${sum}/${count} = ${avg}`,
  ];

  return buildFromSequence(
    mode,
    kind,
    seq,
    steps,
    `Generated ${count} consecutive ${kind === 'integer' ? '' : kind + ' '}integers starting at ${start}.`.replace(
      '  ',
      ' ',
    ),
  );
}

export function buildFromSumResult(
  mode: CiMode,
  kind: CiSequenceKind,
  S: number,
  k: number,
): CiResult | { noSolution: true; message: string } {
  let n: number | null;
  if (kind === 'integer') {
    n = startFromSumInteger(S, k);
  } else {
    n = startFromSumStepTwo(S, k);
    if (n != null) {
      const start = n;
      if (kind === 'even' && !isEven(start)) n = null;
      else if (kind === 'odd' && !isOdd(start)) n = null;
    }
  }

  if (n == null || !Number.isInteger(n)) {
    return {
      noSolution: true,
      message: 'No valid consecutive integer sequence exists for these inputs.',
    };
  }

  const step = stepForKind(kind);
  const seq = generateSequence(n, k, step);
  const sum = sequenceSum(seq);

  const formulaStep =
    kind === 'integer'
      ? `Step 3 — n = (2S − k(k−1))/(2k) = (2·${S} − ${k}·${k - 1})/(2·${k}) = ${n}`
      : `Step 3 — n = S/k − (k−1) = ${S}/${k} − ${k - 1} = ${n}`;

  const steps = [
    `Step 1 — Known sum: S = ${S}`,
    `Step 2 — Number of terms: k = ${k}`,
    formulaStep,
    `Step 4 — Sequence: ${formatSequence(seq)}`,
    `Step 5 — Verify sum: ${formatSequence(seq)} = ${sum}`,
  ];

  return buildFromSequence(
    mode,
    kind,
    seq,
    steps,
    `Found ${k} consecutive ${kind === 'integer' ? '' : kind + ' '}integers summing to ${S}.`.replace(
      '  ',
      ' ',
    ),
  );
}

export function buildCountRangeResult(
  mode: CiMode,
  a: number,
  l: number,
): CiResult {
  const count = l - a + 1;
  const seq = generateSequence(a, count, 1);
  const sum = sequenceSum(seq);
  const avg = sequenceAverage(seq);

  const steps = [
    `Step 1 — Starting integer: a = ${a}`,
    `Step 2 — Ending integer: l = ${l}`,
    `Step 3 — Count: k = l − a + 1 = ${l} − ${a} + 1 = ${count}`,
    `Step 4 — Sequence: ${formatSequence(seq)}`,
    `Step 5 — Sum S = ${sum}; average = ${avg}`,
  ];

  return buildFromSequence(
    mode,
    'integer',
    seq,
    steps,
    `There are ${count} consecutive integers from ${a} through ${l}.`,
  );
}

export function resolveKind(
  mode: CiMode,
  fromSumKind: CiSequenceKind,
): CiSequenceKind {
  return kindForMode(mode, fromSumKind);
}

export function formatResultSummary(
  result: CiResult,
  pageUrl: string,
): string {
  return [
    result.primaryResult,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
