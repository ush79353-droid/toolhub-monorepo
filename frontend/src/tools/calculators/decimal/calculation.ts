/**
 * Decimal arithmetic — scaled-integer pure engine.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type DecimalMode,
  type DecimalResult,
  type PlaceDigit,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const MAX_ABS = 1e15;
const MAX_SCALE = 12;

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  if (Math.abs(n) > MAX_ABS) return null;
  return n;
}

export function decimalScale(rawOrNumber: string | number): number {
  if (typeof rawOrNumber === 'number') {
    if (!Number.isFinite(rawOrNumber) || Number.isInteger(rawOrNumber)) return 0;
    const s = rawOrNumber.toString().toLowerCase();
    if (s.includes('e')) {
      const [mant = '', expStr = '0'] = s.split('e');
      const exp = Number(expStr);
      const frac = (mant.split('.')[1] ?? '').length;
      return Math.max(0, Math.min(MAX_SCALE, frac - exp));
    }
    return Math.min(MAX_SCALE, (s.split('.')[1] ?? '').length);
  }
  const t = rawOrNumber.trim().replace(/,/g, '').toLowerCase();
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

export function formatNum(n: number, fixedPlaces?: number): string {
  if (!Number.isFinite(n)) return '';
  const v = Object.is(n, -0) ? 0 : n;
  if (fixedPlaces != null && fixedPlaces >= 0) {
    return v.toFixed(fixedPlaces);
  }
  if (Number.isInteger(v)) return String(v);
  return v
    .toFixed(MAX_SCALE)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

function scaledOp(
  a: number,
  b: number,
  scaleA: number,
  scaleB: number,
  op: 'add' | 'sub' | 'mul',
): number | null {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  if (op === 'add' || op === 'sub') {
    const scale = Math.min(MAX_SCALE, Math.max(scaleA, scaleB, 0));
    const f = 10 ** scale;
    const ai = Math.round(a * f);
    const bi = Math.round(b * f);
    const r = op === 'add' ? ai + bi : ai - bi;
    if (!Number.isSafeInteger(r) && Math.abs(r) > Number.MAX_SAFE_INTEGER) {
      const fb = op === 'add' ? a + b : a - b;
      return Number.isFinite(fb) ? (Object.is(fb, -0) ? 0 : fb) : null;
    }
    const out = r / f;
    return Object.is(out, -0) ? 0 : out;
  }
  // mul
  const sa = Math.min(MAX_SCALE, Math.max(scaleA, 0));
  const sb = Math.min(MAX_SCALE, Math.max(scaleB, 0));
  const fa = 10 ** sa;
  const fb = 10 ** sb;
  const ai = Math.round(a * fa);
  const bi = Math.round(b * fb);
  if (
    !Number.isSafeInteger(ai * bi) &&
    Math.abs(ai * bi) > Number.MAX_SAFE_INTEGER
  ) {
    const prod = a * b;
    return Number.isFinite(prod) ? (Object.is(prod, -0) ? 0 : prod) : null;
  }
  const out = (ai * bi) / (fa * fb);
  return Object.is(out, -0) ? 0 : out;
}

export function addDecimals(
  a: number,
  b: number,
  sa = 0,
  sb = 0,
): number | null {
  return scaledOp(a, b, sa, sb, 'add');
}

export function subtractDecimals(
  a: number,
  b: number,
  sa = 0,
  sb = 0,
): number | null {
  return scaledOp(a, b, sa, sb, 'sub');
}

export function multiplyDecimals(
  a: number,
  b: number,
  sa = 0,
  sb = 0,
): number | null {
  return scaledOp(a, b, sa, sb, 'mul');
}

export function divideDecimals(
  a: number,
  b: number,
  precision = 12,
): { value: number; repeating: boolean } | null {
  if (!Number.isFinite(a) || !Number.isFinite(b) || b === 0) return null;
  const q = a / b;
  if (!Number.isFinite(q)) return null;
  // Heuristic: terminating if scaled quotient is near-integer at scale 12
  const scale = Math.min(MAX_SCALE, Math.max(0, precision));
  const rounded = Number(q.toFixed(scale));
  const repeating = !nearlyInt(q * 10 ** Math.min(scale, 6));
  return {
    value: Object.is(rounded, -0) ? 0 : rounded,
    repeating: repeating && !Number.isInteger(q),
  };
}

function nearlyInt(n: number): boolean {
  return Math.abs(n - Math.round(n)) < 1e-9;
}

export function roundDecimal(n: number, places: number): number {
  const p = Math.max(0, Math.min(10, Math.floor(places)));
  const f = 10 ** p;
  const r = Math.round((n + Number.EPSILON) * f) / f;
  return Object.is(r, -0) ? 0 : r;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

/** Terminating decimal string → simplified fraction. */
export function decimalToFraction(
  raw: string,
): { num: number; den: number; label: string } | null {
  const n = parseNumber(raw);
  if (n == null) return null;
  const t = raw.trim().replace(/,/g, '');
  const neg = t.startsWith('-');
  const body = neg ? t.slice(1) : t;
  if (!body.includes('.')) {
    const num = Math.trunc(n);
    return { num, den: 1, label: `${num}/1` };
  }
  const [whole = '0', frac = ''] = body.split('.');
  if (!/^\d+$/.test(frac) || frac.length > MAX_SCALE) {
    // fallback approximate
    const scale = Math.min(6, decimalScale(raw));
    const den = 10 ** scale;
    let num = Math.round(Math.abs(n) * den);
    const g = gcd(num, den);
    num /= g;
    const d = den / g;
    const signed = neg ? -num : num;
    return { num: signed, den: d, label: `${signed}/${d}` };
  }
  const den = 10 ** frac.length;
  let num = Number(whole) * den + Number(frac);
  const g = gcd(num, den);
  num /= g;
  const d = den / g;
  const signed = neg ? -num : num;
  return { num: signed, den: d, label: `${signed}/${d}` };
}

export function compareDecimals(a: number, b: number): 'greater' | 'less' | 'equal' {
  const sa = decimalScale(a);
  const sb = decimalScale(b);
  const diff = subtractDecimals(a, b, sa, sb);
  if (diff == null) {
    if (a === b) return 'equal';
    return a > b ? 'greater' : 'less';
  }
  if (Math.abs(diff) < 1e-12) return 'equal';
  return diff > 0 ? 'greater' : 'less';
}

const WHOLE_PLACES = ['Ones', 'Tens', 'Hundreds', 'Thousands', 'Ten thousands', 'Hundred thousands', 'Millions'];
const FRAC_PLACES = [
  'Tenths',
  'Hundredths',
  'Thousandths',
  'Ten-thousandths',
  'Hundred-thousandths',
  'Millionths',
];

export function placeValues(raw: string): PlaceDigit[] {
  const t = raw.trim().replace(/,/g, '').replace(/^-/, '');
  if (!t || !/^\d*\.?\d+$/.test(t)) return [];
  const [whole = '0', frac = ''] = t.split('.');
  const digits: PlaceDigit[] = [];
  const w = whole.replace(/^0+(?=\d)/, '') || '0';
  for (let i = 0; i < w.length; i++) {
    const placeIdx = w.length - 1 - i;
    digits.push({
      digit: w[i]!,
      place: WHOLE_PLACES[placeIdx] ?? `10^${placeIdx}`,
    });
  }
  for (let i = 0; i < frac.length && i < FRAC_PLACES.length; i++) {
    digits.push({ digit: frac[i]!, place: FRAC_PLACES[i]! });
  }
  return digits;
}

export function buildDecimalResult(
  mode: DecimalMode,
  aRaw: string,
  bRaw: string,
  precisionRaw: string,
): DecimalResult | null {
  const precision = Math.max(
    0,
    Math.min(10, Math.floor(Number(precisionRaw.trim()) || 2)),
  );

  const needsB =
    mode === 'add' ||
    mode === 'subtract' ||
    mode === 'multiply' ||
    mode === 'divide' ||
    mode === 'compare' ||
    mode === 'fromFraction';

  const a = parseNumber(aRaw);
  if (a == null) return null;
  const b = needsB ? parseNumber(bRaw) : null;
  if (needsB && b == null) return null;

  const sa = decimalScale(aRaw);
  const sb = bRaw ? decimalScale(bRaw) : 0;
  const fa = formatNum(a);
  const fb = b != null ? formatNum(b) : null;

  let value: number | null = null;
  let formattedValue = '';
  let primary = '';
  let compareLabel: string | null = null;
  let fractionLabel: string | null = null;
  let percentLabel: string | null = null;
  let placeDigits: PlaceDigit[] = [];
  let isRepeating = false;
  let steps: string[] = [];
  let explanation = '';

  switch (mode) {
    case 'add': {
      value = addDecimals(a, b!, sa, sb);
      if (value == null) return null;
      formattedValue = formatNum(value);
      primary = `${fa} + ${fb} = ${formattedValue}`;
      steps = [
        `Step 1 — Align decimals: ${fa} and ${fb}`,
        `Step 2 — Add using scaled integers (scale ${Math.max(sa, sb)})`,
        `Step 3 — Result: ${formattedValue}`,
      ];
      explanation = 'Decimal addition aligns place values, then adds.';
      break;
    }
    case 'subtract': {
      value = subtractDecimals(a, b!, sa, sb);
      if (value == null) return null;
      formattedValue = formatNum(value);
      primary = `${fa} − ${fb} = ${formattedValue}`;
      steps = [
        `Step 1 — Align decimals: ${fa} and ${fb}`,
        'Step 2 — Subtract place by place (borrow if needed)',
        `Step 3 — Result: ${formattedValue}`,
      ];
      explanation = 'Decimal subtraction aligns place values, then subtracts.';
      break;
    }
    case 'multiply': {
      value = multiplyDecimals(a, b!, sa, sb);
      if (value == null) return null;
      formattedValue = formatNum(value);
      primary = `${fa} × ${fb} = ${formattedValue}`;
      steps = [
        `Step 1 — Multiply as integers, track ${sa + sb} decimal place(s)`,
        `Step 2 — Place the decimal point in the product`,
        `Step 3 — Result: ${formattedValue}`,
      ];
      explanation =
        'Multiply ignoring points, then restore total decimal places.';
      break;
    }
    case 'divide': {
      if (b === 0) return null;
      const div = divideDecimals(a, b!, Math.max(precision, 6));
      if (!div) return null;
      value = div.value;
      isRepeating = div.repeating;
      formattedValue = isRepeating
        ? formatNum(value, precision)
        : formatNum(value);
      primary = `${fa} ÷ ${fb} = ${formattedValue}${isRepeating ? '…' : ''}`;
      steps = [
        `Step 1 — Divide ${fa} by ${fb}`,
        b !== 0 && Math.abs(b!) < 1
          ? 'Step 2 — Shift decimals to simplify when useful'
          : 'Step 2 — Perform the division',
        `Step 3 — Result: ${formattedValue}${isRepeating ? ' (repeating / truncated)' : ''}`,
      ];
      explanation = isRepeating
        ? 'Quotient is non-terminating; shown to the selected precision.'
        : 'Decimal division yields a terminating quotient.';
      break;
    }
    case 'compare': {
      const cmp = compareDecimals(a, b!);
      compareLabel =
        cmp === 'equal'
          ? `${fa} = ${fb}`
          : cmp === 'greater'
            ? `${fa} > ${fb}`
            : `${fa} < ${fb}`;
      primary = compareLabel;
      formattedValue = compareLabel;
      value = a;
      steps = [
        `Step 1 — Compare ${fa} and ${fb}`,
        'Step 2 — Trailing zeros do not change value',
        `Step 3 — ${compareLabel}`,
      ];
      explanation = 'Decimal comparison uses place-aligned values.';
      break;
    }
    case 'round': {
      value = roundDecimal(a, precision);
      formattedValue = formatNum(value, precision);
      primary = `${fa} ≈ ${formattedValue} (${precision} d.p.)`;
      steps = [
        `Step 1 — Round ${fa} to ${precision} decimal place(s)`,
        'Step 2 — Look at the next digit (half rounds away via Math.round)',
        `Step 3 — Result: ${formattedValue}`,
      ];
      explanation = `Rounded to ${precision} decimal place(s).`;
      break;
    }
    case 'toFraction': {
      const frac = decimalToFraction(aRaw);
      if (!frac) return null;
      value = a;
      fractionLabel = frac.label;
      formattedValue = frac.label;
      primary = `${fa} = ${frac.label}`;
      steps = [
        `Step 1 — Write ${fa} as a fraction over a power of 10`,
        `Step 2 — Simplify by GCD → ${frac.label}`,
      ];
      explanation = 'Terminating decimals convert to simplified fractions.';
      break;
    }
    case 'fromFraction': {
      if (b === 0) return null;
      const div = divideDecimals(a, b!, Math.max(precision, 6));
      if (!div) return null;
      value = div.value;
      isRepeating = div.repeating;
      formattedValue = isRepeating
        ? formatNum(value, precision)
        : formatNum(value);
      primary = `${fa}/${fb} = ${formattedValue}${isRepeating ? '…' : ''}`;
      steps = [
        `Step 1 — Divide numerator ${fa} by denominator ${fb}`,
        `Step 2 — Result: ${formattedValue}${isRepeating ? ' (repeating)' : ''}`,
      ];
      explanation = 'Fraction → decimal by division.';
      break;
    }
    case 'toPercent': {
      value = multiplyDecimals(a, 100, sa, 0);
      if (value == null) return null;
      formattedValue = formatNum(value);
      percentLabel = `${formattedValue}%`;
      primary = `${fa} × 100 = ${formattedValue}%`;
      steps = [
        `Step 1 — Multiply decimal by 100: ${fa} × 100`,
        `Step 2 — Result: ${formattedValue}%`,
      ];
      explanation = 'Decimal → percent: multiply by 100.';
      break;
    }
    case 'fromPercent': {
      value = divideDecimals(a, 100, 12)?.value ?? null;
      if (value == null) return null;
      formattedValue = formatNum(value);
      primary = `${fa}% ÷ 100 = ${formattedValue}`;
      steps = [
        `Step 1 — Divide percent by 100: ${fa} ÷ 100`,
        `Step 2 — Result: ${formattedValue}`,
      ];
      explanation = 'Percent → decimal: divide by 100.';
      break;
    }
    case 'placeValue': {
      placeDigits = placeValues(aRaw);
      value = a;
      formattedValue = fa;
      primary = `Place values for ${fa}`;
      steps = [
        `Step 1 — Split ${fa} into whole and fractional digits`,
        'Step 2 — Label each digit with its place value',
      ];
      explanation = 'Each digit has a place value relative to the decimal point.';
      break;
    }
  }

  return {
    mode,
    a,
    b,
    value,
    formattedA: fa,
    formattedB: fb,
    formattedValue,
    primaryResult: primary,
    compareLabel,
    fractionLabel,
    percentLabel,
    placeDigits,
    isRepeating,
    steps,
    secondaryLines: [
      `A = ${fa}`,
      fb != null ? `B = ${fb}` : '',
      `Result: ${formattedValue}`,
      isRepeating ? 'Note: repeating / truncated display' : '',
    ].filter(Boolean),
    explanation,
  };
}

export function formatResultSummary(
  result: DecimalResult,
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
