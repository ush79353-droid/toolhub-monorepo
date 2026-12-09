/**
 * Division — scaled decimals + BigInt integer long division (pure).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type DivisionInput,
  type DivisionMode,
  type DivisionResult,
  type LongDivisionStep,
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
  return Object.is(n, -0) ? 0 : n;
}

export function decimalScale(raw: string): number {
  const t = raw.trim().replace(/,/g, '').toLowerCase();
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
    return v
      .toFixed(fixedPlaces)
      .replace(/(\.\d*?[1-9])0+$/, '$1')
      .replace(/\.0+$/, '');
  }
  if (Number.isInteger(v)) return String(v);
  return v
    .toFixed(MAX_SCALE)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

export function parsePrecision(raw: string): number | null {
  const t = raw.trim();
  if (!t) return 6;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isInteger(n) || n < 0 || n > 12) return null;
  return n;
}

export function isWholeNumber(n: number): boolean {
  return Number.isFinite(n) && Number.isInteger(n);
}

/** Truncating integer division: Q = trunc(A/B), R = A − B·Q */
export function integerDivide(
  a: number,
  b: number,
): { q: number; r: number } | null {
  if (!Number.isFinite(a) || !Number.isFinite(b) || b === 0) return null;
  if (!isWholeNumber(a) || !isWholeNumber(b)) return null;
  const A = BigInt(a);
  const B = BigInt(b);
  const q = A / B; // trunc toward 0 in JS BigInt
  const r = A - B * q;
  return { q: Number(q), r: Number(r) };
}

export function divideScaled(
  a: number,
  b: number,
  precision: number,
): { value: number; repeating: boolean; exact: boolean } | null {
  if (!Number.isFinite(a) || !Number.isFinite(b) || b === 0) return null;
  const q = a / b;
  if (!Number.isFinite(q)) return null;
  const p = Math.max(0, Math.min(MAX_SCALE, precision));
  const rounded = Number(q.toFixed(p));
  const exact =
    Number.isInteger(q) ||
    Math.abs(q * 10 ** Math.min(p, 8) - Math.round(q * 10 ** Math.min(p, 8))) <
      1e-8;
  const repeating = !exact && !Number.isInteger(q);
  return {
    value: Object.is(rounded, -0) ? 0 : rounded,
    repeating,
    exact: exact || Number.isInteger(q),
  };
}

/**
 * Long division for nonnegative BigInt dividend/divisor.
 * Returns quotient digits string and step list.
 */
export function longDivisionBigInt(
  dividend: bigint,
  divisor: bigint,
): { quotient: bigint; remainder: bigint; digits: string; steps: LongDivisionStep[] } {
  if (divisor === 0n) {
    return { quotient: 0n, remainder: 0n, digits: '0', steps: [] };
  }
  if (dividend === 0n) {
    return {
      quotient: 0n,
      remainder: 0n,
      digits: '0',
      steps: [
        {
          bringDown: '0',
          quotientDigit: '0',
          product: '0',
          difference: '0',
          note: '0 ÷ anything nonzero = 0',
        },
      ],
    };
  }

  const digs = dividend.toString();
  const steps: LongDivisionStep[] = [];
  let rem = 0n;
  let qStr = '';

  for (let i = 0; i < digs.length; i++) {
    rem = rem * 10n + BigInt(digs[i]!);
    const digit = rem / divisor;
    const product = digit * divisor;
    const next = rem - product;
    // Skip leading zero quotient digits until we place the first nonzero
    if (qStr.length === 0 && digit === 0n && i < digs.length - 1) {
      steps.push({
        bringDown: rem.toString(),
        quotientDigit: '0',
        product: '0',
        difference: next.toString(),
        note: `Working value ${rem} < ${divisor}; bring down next digit`,
      });
      rem = next;
      continue;
    }
    qStr += digit.toString();
    steps.push({
      bringDown: rem.toString(),
      quotientDigit: digit.toString(),
      product: product.toString(),
      difference: next.toString(),
      note: `${rem} ÷ ${divisor} → ${digit}; ${divisor}×${digit}=${product}; subtract → ${next}`,
    });
    rem = next;
  }

  if (!qStr) qStr = '0';
  const quotient = BigInt(qStr);
  return { quotient, remainder: rem, digits: qStr, steps };
}

export function calculateLongDivision(
  a: number,
  b: number,
): {
  q: number;
  r: number;
  digits: string;
  steps: LongDivisionStep[];
  sign: 1 | -1;
} | null {
  if (!isWholeNumber(a) || !isWholeNumber(b) || b === 0) return null;
  const sign: 1 | -1 = a < 0 !== b < 0 ? -1 : 1;
  const absA = BigInt(Math.abs(a));
  const absB = BigInt(Math.abs(b));
  const { quotient, remainder, digits, steps } = longDivisionBigInt(absA, absB);
  // Truncating signed quotient: sign * floor(|a|/|b|) for positive rem on abs,
  // but JS trunc: for negative results use truncating identity on originals.
  const id = integerDivide(a, b)!;
  return {
    q: id.q,
    r: id.r,
    digits: sign < 0 && id.q !== 0 ? `−${digits}` : digits,
    steps,
    sign,
  };
}

function modeSteps(
  mode: DivisionMode,
  fa: string,
  fb: string,
  fq: string,
  iq: string | null,
  fr: string | null,
  long: readonly LongDivisionStep[],
): string[] {
  const steps: string[] = [
    `Step 1 — Dividend A = ${fa}`,
    `Step 2 — Divisor B = ${fb}`,
  ];
  if (mode === 'integer') {
    steps.push(`Step 3 — Integer quotient Q = trunc(${fa}÷${fb}) = ${iq}`);
    steps.push(`Step 4 — Remainder R = ${fa} − ${fb}×${iq} = ${fr}`);
    steps.push(`Step 5 — Check: ${fa} = ${fb}×${iq}+${fr}`);
    return steps;
  }
  if (mode === 'long') {
    steps.push('Step 3 — Long division (absolute values):');
    long.forEach((s, i) => {
      steps.push(`  ${i + 1}. ${s.note}`);
    });
    steps.push(`Step 4 — Quotient = ${iq ?? fq}, remainder = ${fr ?? '0'}`);
    return steps;
  }
  steps.push(`Step 3 — Quotient C = ${fa}÷${fb} = ${fq}`);
  if (iq != null && fr != null) {
    steps.push(`Step 4 — Integer view: Q = ${iq}, R = ${fr}`);
    steps.push(`Step 5 — Identity: ${fa} = ${fb}×${iq}+${fr}`);
  }
  return steps;
}

export function buildDivisionResult(
  a: number,
  b: number,
  input: DivisionInput,
  formattedA: string,
  formattedB: string,
  precision: number,
): DivisionResult | null {
  if (!Number.isFinite(a) || !Number.isFinite(b) || b === 0) return null;

  const mode = input.mode;
  const bothIntegers = isWholeNumber(a) && isWholeNumber(b);
  const intDiv = bothIntegers ? integerDivide(a, b) : null;

  if (mode === 'integer' && !bothIntegers) {
    return null; // validation should catch
  }

  let longSteps: LongDivisionStep[] = [];
  let longDigits = '';
  if ((mode === 'long' || mode === 'integer') && bothIntegers) {
    const ld = calculateLongDivision(a, b);
    if (ld) {
      longSteps = [...ld.steps];
      longDigits = ld.digits;
    }
  }

  const div = divideScaled(a, b, precision);
  if (!div) return null;

  const quotient = div.value;
  const fq =
    mode === 'decimal' || mode === 'standard'
      ? formatNum(quotient, precision)
      : formatNum(quotient);

  const iq = intDiv?.q ?? null;
  const rem = intDiv?.r ?? null;
  const fiq = iq != null ? formatNum(iq) : null;
  const fr = rem != null ? formatNum(rem) : null;

  const identityHolds =
    intDiv != null ? a === b * intDiv.q + intDiv.r : null;

  let primaryResult = `${formattedA} ÷ ${formattedB} = ${fq}`;
  if (mode === 'integer' && fiq != null && fr != null) {
    primaryResult = `${formattedA} ÷ ${formattedB} → Q = ${fiq}, R = ${fr}`;
  }
  if (mode === 'long' && fiq != null) {
    primaryResult = `Long division: ${formattedA} ÷ ${formattedB} = ${fiq}${
      fr != null && fr !== '0' ? ` rem ${fr}` : ''
    }`;
  }

  const steps = modeSteps(mode, formattedA, formattedB, fq, fiq, fr, longSteps);

  const secondaryLines = [
    `Division (C): ${fq}`,
    fiq != null ? `Integer quotient (Q): ${fiq}` : '',
    fr != null
      ? `Remainder (R): ${fr}`
      : bothIntegers
        ? ''
        : 'Remainder: n/a for non-integer inputs (use Integer mode on whole numbers)',
    identityHolds ? `Check: ${formattedA} = ${formattedB}×${fiq}+${fr}` : '',
    div.repeating ? `Note: quotient rounded to ${precision} d.p.` : '',
  ].filter(Boolean);

  return {
    mode,
    a,
    b,
    formattedA,
    formattedB,
    quotient,
    formattedQuotient: fq,
    integerQuotient: iq,
    formattedIntegerQuotient: fiq,
    remainder: rem,
    formattedRemainder: fr,
    identityHolds,
    isExact: div.exact || (rem === 0 && bothIntegers),
    isRepeating: div.repeating,
    usedIntegerPath: bothIntegers,
    longSteps,
    longQuotientDigits: longDigits,
    primaryResult,
    steps,
    secondaryLines,
    explanation:
      rem != null && rem !== 0
        ? `${formattedA} = ${formattedB}×${fiq}+${fr} (truncating division).`
        : `${formattedA} ÷ ${formattedB} = ${fq}.`,
  };
}

export function formatResultSummary(
  result: DivisionResult,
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
