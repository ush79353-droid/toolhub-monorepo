/**
 * Arithmetic mean — parse list, sum, count, average.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type AverageResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const MAX_ABS = 1e15;
const MAX_SCALE = 12;

export function parseNumberToken(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  if (Math.abs(n) > MAX_ABS) return null;
  return n;
}

export function decimalScale(raw: string): number {
  const t = raw.trim().toLowerCase();
  if (t.includes('e')) {
    const [mant = '', expStr = '0'] = t.split('e');
    const exp = Number(expStr);
    const frac = (mant.split('.')[1] ?? '').length;
    return Math.max(0, Math.min(MAX_SCALE, frac - exp));
  }
  const i = t.indexOf('.');
  if (i < 0) return 0;
  return Math.min(MAX_SCALE, t.length - i - 1);
}

export function formatNum(n: number): string {
  if (!Number.isFinite(n)) return '';
  const normalized = Object.is(n, -0) ? 0 : n;
  if (Number.isInteger(normalized)) return String(normalized);
  return normalized
    .toFixed(MAX_SCALE)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

/**
 * Split on commas / whitespace / newlines.
 * Empty tokens from repeated separators are skipped (not treated as 0).
 * Any non-empty invalid token → error (not silently ignored).
 */
export function parseNumberInput(
  raw: string,
): { values: number[]; tokens: string[] } | { error: string } {
  const t = raw.trim();
  if (!t) return { error: 'Enter at least one number to calculate the average.' };

  const tokens = t.split(/[\s,]+/).filter((part) => part.length > 0);
  if (tokens.length === 0) {
    return { error: 'Enter at least one number to calculate the average.' };
  }

  const values: number[] = [];
  for (const token of tokens) {
    const n = parseNumberToken(token);
    if (n == null) {
      return {
        error:
          'Please enter valid numbers separated by commas, spaces, or new lines.',
      };
    }
    values.push(n);
  }
  return { values, tokens };
}

export function addNumbers(
  a: number,
  b: number,
  scaleA = 0,
  scaleB = 0,
): number | null {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  const scale = Math.min(MAX_SCALE, Math.max(scaleA, scaleB, 0));
  const factor = 10 ** scale;
  const sum = (Math.round(a * factor) + Math.round(b * factor)) / factor;
  if (!Number.isFinite(sum)) return null;
  return Object.is(sum, -0) ? 0 : sum;
}

export function calculateSum(
  values: readonly number[],
  tokens?: readonly string[],
): number | null {
  if (values.length === 0) return null;
  let sum = 0;
  let scale = 0;
  for (let i = 0; i < values.length; i++) {
    const v = values[i]!;
    const s = tokens?.[i] != null ? decimalScale(tokens[i]!) : 0;
    const next = addNumbers(sum, v, scale, s);
    if (next == null) return null;
    sum = next;
    scale = Math.max(scale, s, decimalScale(formatNum(sum)));
  }
  return sum;
}

export function calculateCount(values: readonly number[]): number {
  return values.length;
}

export function calculateAverage(
  sum: number,
  count: number,
): number | null {
  if (!Number.isFinite(sum) || count <= 0) return null;
  const avg = sum / count;
  if (!Number.isFinite(avg)) return null;
  return Object.is(avg, -0) ? 0 : avg;
}

export function calculateMinimum(values: readonly number[]): number | null {
  if (values.length === 0) return null;
  return Math.min(...values);
}

export function calculateMaximum(values: readonly number[]): number | null {
  if (values.length === 0) return null;
  return Math.max(...values);
}

export function buildAverageResult(raw: string): AverageResult | { error: string } {
  const parsed = parseNumberInput(raw);
  if ('error' in parsed) return { error: parsed.error };

  const { values, tokens } = parsed;
  const sum = calculateSum(values, tokens);
  if (sum == null) return { error: 'Unable to sum these values.' };

  const count = calculateCount(values);
  const average = calculateAverage(sum, count);
  if (average == null) return { error: 'Unable to calculate the average.' };

  const minimum = calculateMinimum(values)!;
  const maximum = calculateMaximum(values)!;
  const formattedSum = formatNum(sum);
  const formattedAverage = formatNum(average);
  const formattedValues = values.map((v) => formatNum(v)).join(', ');
  const addExpr =
    values.length <= 12
      ? values.map((v) => formatNum(v)).join(' + ')
      : `${values
          .slice(0, 8)
          .map((v) => formatNum(v))
          .join(' + ')} + …`;

  const steps = [
    `Step 1 — Add all values: ${addExpr} = ${formattedSum}`,
    `Step 2 — Count the numbers: n = ${count}`,
    'Step 3 — Apply x̄ = Sum / Count',
    `Step 4 — Substitute: x̄ = ${formattedSum} / ${count}`,
    `Step 5 — Result: x̄ = ${formattedAverage}`,
  ];

  return {
    values,
    sum,
    count,
    average,
    minimum,
    maximum,
    formattedValues,
    formattedSum,
    formattedAverage,
    primaryResult: `Average: ${formattedAverage}`,
    steps,
    secondaryLines: [
      `Values: ${formattedValues}`,
      `Sum: ${formattedSum}`,
      `Count: ${count}`,
      `Minimum: ${formatNum(minimum)}`,
      `Maximum: ${formatNum(maximum)}`,
      `Calculation: ${formattedSum} ÷ ${count} = ${formattedAverage}`,
    ],
    explanation: `The arithmetic average of the ${count} number${count === 1 ? '' : 's'} is ${formattedAverage}.`,
  };
}

export function formatResultSummary(
  result: AverageResult,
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
