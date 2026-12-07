import { calculateHarmonicSeries } from './calculation';
import {
  MAX_EXACT_TERMS,
  type HarmonicSeriesFieldErrors,
  type HarmonicSeriesInput,
  type HarmonicSeriesResult,
} from './types';

function parsePositiveInt(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isInteger(n) || n <= 0) return null;
  return n;
}

function parsePositiveNumber(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function evaluateHarmonicSeries(input: HarmonicSeriesInput): {
  errors: HarmonicSeriesFieldErrors;
  result: HarmonicSeriesResult | null;
} {
  const errors: HarmonicSeriesFieldErrors = {};

  const needsRange =
    input.calcMode === 'partial' ||
    input.calcMode === 'generalized' ||
    input.calcMode === 'alternating';
  const needsN =
    input.calcMode === 'harmonic-number' || input.calcMode === 'term';

  let start = 1;
  let termCount = 1;
  let n = 1;

  if (needsRange) {
    const s = parsePositiveInt(input.startTerm);
    const c = parsePositiveInt(input.termCount);
    if (s == null) errors.startTerm = 'Enter a positive integer starting term.';
    else start = s;
    if (c == null) errors.termCount = 'Enter a positive integer term count.';
    else termCount = c;
  }

  if (needsN) {
    const nn = parsePositiveInt(input.n);
    if (nn == null) errors.n = 'Enter a positive integer n.';
    else n = nn;
  }

  let exponent: number | null = null;
  const family =
    input.calcMode === 'generalized'
      ? 'generalized'
      : input.calcMode === 'alternating'
        ? 'alternating'
        : input.calcMode === 'harmonic-number'
          ? 'standard'
          : input.seriesFamily;

  if (family === 'generalized' || input.calcMode === 'generalized') {
    const p = parsePositiveNumber(input.exponent);
    if (p == null) errors.exponent = 'Enter a positive exponent p.';
    else exponent = p;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const span =
    input.calcMode === 'harmonic-number' || input.calcMode === 'term'
      ? input.calcMode === 'term'
        ? 1
        : n
      : termCount;

  if (span > MAX_EXACT_TERMS * 20) {
    errors.form = `Term count is too large (max practical ${MAX_EXACT_TERMS} for most modes).`;
    return { errors, result: null };
  }

  try {
    const result = calculateHarmonicSeries(input, {
      start,
      termCount,
      n,
      exponent,
    });
    return { errors, result };
  } catch (e) {
    errors.form = e instanceof Error ? e.message : 'Calculation failed.';
    return { errors, result: null };
  }
}
