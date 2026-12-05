import { generateAmdahlResult } from './calculation';
import type {
  AlFieldErrors,
  AmdahlInput,
  AmdahlResult,
  ParallelPortion,
} from './types';

function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/** Accept 0–1 fraction, or 0–100 with optional % (→ fraction). */
export function validateParallelFraction(raw: string): {
  value: number | null;
  error?: string;
} {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    return {
      value: null,
      error: 'Enter a valid parallelizable fraction between 0 and 1.',
    };
  }
  const hasPct = t.endsWith('%');
  const n = Number(hasPct ? t.slice(0, -1) : t);
  if (!Number.isFinite(n)) {
    return {
      value: null,
      error: 'Enter a valid parallelizable fraction between 0 and 1.',
    };
  }
  let frac = n;
  if (hasPct || n > 1) {
    if (n < 0 || n > 100) {
      return {
        value: null,
        error: 'Enter a valid parallelizable fraction between 0 and 1.',
      };
    }
    frac = n / 100;
  }
  if (frac < 0 || frac > 1) {
    return {
      value: null,
      error: 'Enter a valid parallelizable fraction between 0 and 1.',
    };
  }
  return { value: frac };
}

export function validateProcessorCount(raw: string): {
  value: number | null;
  error?: string;
} {
  const n = parseNumber(raw);
  if (n == null) {
    return { value: null, error: 'Enter a valid processor count.' };
  }
  if (!Number.isInteger(n) || n < 1) {
    return {
      value: null,
      error: 'Processor count must be at least 1.',
    };
  }
  return { value: n };
}

export function validateOriginalTime(raw: string): {
  value: number | null;
  error?: string;
} {
  const n = parseNumber(raw);
  if (n == null || !(n > 0)) {
    return {
      value: null,
      error: 'Enter a valid original execution time.',
    };
  }
  return { value: n };
}

export function validateOptimizationFactor(raw: string): {
  value: number | null;
  error?: string;
} {
  const n = parseNumber(raw);
  if (n == null || !(n > 0)) {
    return {
      value: null,
      error: 'Enter a valid optimization factor.',
    };
  }
  return { value: n };
}

function parsePortions(portions: ParallelPortion[]): {
  rows: { p: number; n: number }[] | null;
  error?: string;
} {
  const rows: { p: number; n: number }[] = [];
  let sumP = 0;
  for (let i = 0; i < portions.length; i++) {
    const pParsed = validateParallelFraction(portions[i].p);
    if (pParsed.value == null) {
      return {
        rows: null,
        error: `Portion ${i + 1}: enter a valid parallel fraction (0–1).`,
      };
    }
    const nParsed = validateProcessorCount(portions[i].n);
    if (nParsed.value == null) {
      return {
        rows: null,
        error: `Portion ${i + 1}: enter a valid processor count (≥1).`,
      };
    }
    sumP += pParsed.value;
    rows.push({ p: pParsed.value, n: nParsed.value });
  }
  if (sumP > 1 + 1e-12) {
    return {
      rows: null,
      error: 'Parallel fractions cannot exceed 100%.',
    };
  }
  return { rows };
}

export function evaluateAmdahl(input: AmdahlInput): {
  errors: AlFieldErrors;
  result: AmdahlResult | null;
} {
  const errors: AlFieldErrors = {};

  const p = validateParallelFraction(input.parallelFraction);
  if (p.value == null) errors.parallelFraction = p.error;

  const n = validateProcessorCount(input.processors);
  if (n.value == null) errors.processors = n.error;

  const t = validateOriginalTime(input.originalTime);
  if (t.value == null) errors.originalTime = t.error;

  let seqOptFactor = 1;
  if (input.seqOptEnabled) {
    const k = validateOptimizationFactor(input.seqOptFactor);
    if (k.value == null) {
      errors.seqOptFactor = k.error;
    } else {
      seqOptFactor = k.value;
    }
  }

  let portions: { p: number; n: number }[] = [];
  if (input.multiEnabled) {
    const parsed = parsePortions(input.portions);
    if (parsed.rows == null) {
      errors.portions = parsed.error;
    } else {
      portions = parsed.rows;
    }
  }

  if (
    errors.parallelFraction ||
    errors.processors ||
    errors.originalTime ||
    errors.seqOptFactor ||
    errors.portions
  ) {
    return { errors, result: null };
  }

  const result = generateAmdahlResult({
    parallelFraction: p.value!,
    processors: n.value!,
    originalTime: t.value!,
    timeUnit: input.timeUnit,
    seqOptEnabled: input.seqOptEnabled,
    seqOptFactor,
    multiEnabled: input.multiEnabled,
    portions,
  });

  if (
    !Number.isFinite(result.speedup) ||
    !Number.isFinite(result.improvedTime)
  ) {
    errors.form = 'Unable to calculate with the given values.';
    return { errors, result: null };
  }

  return { errors, result };
}
