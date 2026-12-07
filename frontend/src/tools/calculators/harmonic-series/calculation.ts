/**
 * Pure harmonic / generalized / alternating series engine.
 * Finite sums via Kahan summation; large Hn via Euler–Maclaurin asymptotic (labeled).
 */

import {
  CALC_MODES,
  DISCLAIMER,
  EULER_MASCHERONI,
  LN2,
  MAX_EXACT_TERMS,
  MAX_EXPANSION_TERMS,
  MAX_TABLE_ROWS,
  MODEL_NOTE,
  SERIES_FAMILIES,
  type CalcMode,
  type ConvergenceClass,
  type HarmonicSeriesInput,
  type HarmonicSeriesResult,
  type HarmonicTermRow,
  type SeriesFamily,
} from './types';

export function trimNum(n: number, decimals: number): string {
  if (!Number.isFinite(n)) return '—';
  return n.toFixed(decimals);
}

/** Kahan compensated summation of termFn(k) for k = start..end inclusive. */
export function kahanSum(
  start: number,
  end: number,
  termFn: (k: number) => number
): number {
  let sum = 0;
  let c = 0;
  for (let k = start; k <= end; k++) {
    const y = termFn(k) - c;
    const t = sum + y;
    c = t - sum - y;
    sum = t;
  }
  return sum;
}

export function standardTerm(k: number): number {
  return 1 / k;
}

export function generalizedTerm(k: number, p: number): number {
  return 1 / k ** p;
}

export function alternatingTerm(k: number): number {
  return (k % 2 === 1 ? 1 : -1) / k;
}

export function alternatingGeneralizedTerm(k: number, p: number): number {
  return (k % 2 === 1 ? 1 : -1) / k ** p;
}

export function termForFamily(
  family: SeriesFamily,
  k: number,
  p: number | null
): number {
  if (family === 'standard') return standardTerm(k);
  if (family === 'alternating') return alternatingTerm(k);
  return generalizedTerm(k, p ?? 2);
}

/**
 * Euler–Maclaurin asymptotic for Hn (standard only).
 * Hn ≈ ln(n) + γ + 1/(2n) − 1/(12n²) + 1/(120n⁴)
 */
export function harmonicNumberAsymptotic(n: number): number {
  const ln = Math.log(n);
  return (
    ln +
    EULER_MASCHERONI +
    1 / (2 * n) -
    1 / (12 * n * n) +
    1 / (120 * n ** 4)
  );
}

export function harmonicNumberExact(n: number): number {
  return kahanSum(1, n, standardTerm);
}

export function classifyInfiniteSeries(
  family: SeriesFamily,
  p: number | null
): {
  classification: ConvergenceClass;
  label: string;
  infiniteLimitLabel: string | null;
} {
  if (family === 'standard') {
    return {
      classification: 'divergent-positive',
      label: 'Divergent (positive harmonic series)',
      infiniteLimitLabel: null,
    };
  }
  if (family === 'alternating') {
    return {
      classification: 'convergent-conditional',
      label: 'Conditionally convergent → ln(2)',
      infiniteLimitLabel: `ln(2) ≈ ${LN2.toFixed(10)}`,
    };
  }
  const exp = p ?? 1;
  if (exp > 1) {
    return {
      classification: 'convergent-absolute',
      label: 'Absolutely convergent (p-series, p > 1)',
      infiniteLimitLabel: 'ζ(p) (Riemann zeta; not computed here)',
    };
  }
  return {
    classification: 'divergent-positive',
    label: 'Divergent (p-series with p ≤ 1)',
    infiniteLimitLabel: null,
  };
}

export function interpretationFor(
  family: SeriesFamily,
  classification: ConvergenceClass
): string {
  if (family === 'alternating') {
    return 'The calculated value is a finite alternating partial sum. The corresponding infinite alternating harmonic series converges conditionally to ln(2).';
  }
  if (family === 'generalized' && classification === 'convergent-absolute') {
    return 'The corresponding infinite generalized harmonic series converges, and the displayed result is its finite partial sum.';
  }
  if (family === 'standard' || classification === 'divergent-positive') {
    return 'The calculated value represents the finite partial sum of the harmonic series. The corresponding infinite series diverges.';
  }
  return 'The displayed value is a finite partial sum of the selected series.';
}

function familyFromMode(mode: CalcMode, selected: SeriesFamily): SeriesFamily {
  if (mode === 'generalized') return 'generalized';
  if (mode === 'alternating') return 'alternating';
  if (mode === 'harmonic-number') return 'standard';
  return selected;
}

export function resolveRange(
  mode: CalcMode,
  start: number,
  termCount: number,
  n: number
): { start: number; end: number; termCount: number } {
  if (mode === 'harmonic-number') {
    return { start: 1, end: n, termCount: n };
  }
  if (mode === 'term') {
    return { start: n, end: n, termCount: 1 };
  }
  const end = start + termCount - 1;
  return { start, end, termCount };
}

export function buildTable(
  start: number,
  end: number,
  family: SeriesFamily,
  p: number | null,
  maxRows: number
): HarmonicTermRow[] {
  const rows: HarmonicTermRow[] = [];
  let partial = 0;
  let c = 0;
  const last = Math.min(end, start + maxRows - 1);
  for (let k = start; k <= last; k++) {
    const term = termForFamily(family, k, p);
    const y = term - c;
    const t = partial + y;
    c = t - partial - y;
    partial = t;
    rows.push({ index: k, term, partial });
  }
  return rows;
}

export function formatExpansion(
  start: number,
  end: number,
  family: SeriesFamily,
  p: number | null,
  decimals: number
): { symbolic: string; numeric: string } {
  const showEnd = Math.min(end, start + MAX_EXPANSION_TERMS - 1);
  const parts: string[] = [];
  const nums: string[] = [];
  for (let k = start; k <= showEnd; k++) {
    const term = termForFamily(family, k, p);
    if (family === 'alternating') {
      const sign = k % 2 === 1 ? (k === start ? '' : '+') : '−';
      parts.push(k === 1 && start === 1 ? '1' : `${sign}1/${k}`);
    } else if (family === 'generalized' && p != null && p !== 1) {
      parts.push(k === start ? `1/${k}^${trimNum(p, 4)}` : `+1/${k}^${trimNum(p, 4)}`);
    } else {
      parts.push(k === start ? (k === 1 ? '1' : `1/${k}`) : `+1/${k}`);
    }
    nums.push(trimNum(term, Math.min(decimals, 8)));
  }
  const ellipsis = end > showEnd ? ' + …' : '';
  return {
    symbolic: parts.join(' ').replace(/\+ −/g, '− ') + ellipsis,
    numeric: nums.join(' + ') + (end > showEnd ? ' + …' : ''),
  };
}

export function calculateHarmonicSeries(
  input: HarmonicSeriesInput,
  parsed: {
    start: number;
    termCount: number;
    n: number;
    exponent: number | null;
  }
): HarmonicSeriesResult {
  const family = familyFromMode(input.calcMode, input.seriesFamily);
  const range = resolveRange(
    input.calcMode,
    parsed.start,
    parsed.termCount,
    parsed.n
  );
  const p =
    family === 'generalized' ? (parsed.exponent ?? 2) : null;
  const span = range.end - range.start + 1;
  let sum: number;
  let usedApproximation = false;
  let approximationNote: string | null = null;

  if (
    family === 'standard' &&
    range.start === 1 &&
    span > MAX_EXACT_TERMS
  ) {
    sum = harmonicNumberAsymptotic(range.end);
    usedApproximation = true;
    approximationNote = `Exact sum exceeds ${MAX_EXACT_TERMS} terms; using Euler–Maclaurin asymptotic for H_n.`;
  } else if (span > MAX_EXACT_TERMS) {
    throw new Error(
      `Exact summation is limited to ${MAX_EXACT_TERMS} terms for this series type.`
    );
  } else {
    sum = kahanSum(range.start, range.end, (k) =>
      termForFamily(family, k, p)
    );
  }

  const firstTerm = termForFamily(family, range.start, p);
  const lastTerm = termForFamily(family, range.end, p);
  const conv = classifyInfiniteSeries(family, p);
  const expansion = formatExpansion(
    range.start,
    range.end,
    family,
    p,
    input.precision
  );
  const table = buildTable(
    family === 'standard' && range.start === 1 ? 1 : range.start,
    family === 'standard' && range.start === 1
      ? Math.min(range.end, MAX_TABLE_ROWS)
      : Math.min(range.end, range.start + MAX_TABLE_ROWS - 1),
    family,
    p,
    MAX_TABLE_ROWS
  );

  const modeLabel =
    CALC_MODES.find((m) => m.id === input.calcMode)?.label ?? input.calcMode;
  const familyLabel =
    SERIES_FAMILIES.find((s) => s.id === family)?.label ?? family;

  let formulaLatex = '';
  if (input.calcMode === 'term') {
    formulaLatex =
      family === 'alternating'
        ? `a_${range.start} = (-1)^{${range.start}+1}/${range.start}`
        : family === 'generalized'
          ? `a_${range.start} = 1/${range.start}^p`
          : `a_${range.start} = 1/${range.start}`;
  } else if (family === 'alternating') {
    formulaLatex = `A = Σ_{k=${range.start}}^{${range.end}} (-1)^{k+1}/k`;
  } else if (family === 'generalized') {
    formulaLatex = `H = Σ_{k=${range.start}}^{${range.end}} 1/k^p`;
  } else if (range.start === 1) {
    formulaLatex = `H_${range.end} = Σ_{k=1}^{${range.end}} 1/k`;
  } else {
    formulaLatex = `Σ_{k=${range.start}}^{${range.end}} 1/k`;
  }

  const sumLabel = trimNum(sum, input.precision);
  const summaryText = [
    `Mode: ${modeLabel}`,
    `Series: ${familyLabel}`,
    `k = ${range.start} … ${range.end} (${range.termCount} term${range.termCount === 1 ? '' : 's'})`,
    p != null ? `p = ${trimNum(p, 6)}` : null,
    `Partial sum: ${sumLabel}`,
    `Convergence (infinite): ${conv.label}`,
    usedApproximation ? approximationNote : null,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    calcMode: input.calcMode,
    calcModeLabel: modeLabel,
    seriesFamily: family,
    seriesFamilyLabel: familyLabel,
    start: range.start,
    termCount: range.termCount,
    end: range.end,
    exponent: p,
    precision: input.precision,
    sum,
    sumLabel,
    firstTerm,
    lastTerm,
    firstTermLabel: trimNum(firstTerm, input.precision),
    lastTermLabel: trimNum(lastTerm, input.precision),
    formulaLatex,
    expansion: expansion.symbolic,
    expansionNumeric: expansion.numeric,
    convergence: conv.classification,
    convergenceLabel: conv.label,
    infiniteLimitLabel: conv.infiniteLimitLabel,
    interpretation: interpretationFor(family, conv.classification),
    usedApproximation,
    approximationNote,
    table,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: HarmonicSeriesResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${pageUrl}`;
}
