/**
 * Fraction add / subtract — exact integer arithmetic.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type AddSubFractionsResult,
  type FractionFormat,
  type FractionOp,
  type FractionParts,
  type FractionValue,
  type MixedDisplay,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

const MAX_ABS = 1_000_000_000_000;

export function parseInteger(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^-?\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isSafeInteger(n)) return null;
  if (Math.abs(n) > MAX_ABS) return null;
  return n;
}

/** Allow empty whole → 0 for mixed mode. */
export function parseWhole(raw: string, required: boolean): number | null {
  const t = raw.trim();
  if (!t) return required ? null : 0;
  return parseInteger(t);
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function lcm(a: number, b: number): number {
  const aa = Math.abs(Math.trunc(a));
  const bb = Math.abs(Math.trunc(b));
  if (aa === 0 || bb === 0) return 0;
  const g = gcd(aa, bb);
  const product = (aa / g) * bb;
  return product;
}

export function simplifyFraction(
  numerator: number,
  denominator: number,
): FractionValue | null {
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator)) return null;
  if (denominator === 0) return null;

  let n = Math.trunc(numerator);
  let d = Math.trunc(denominator);
  if (d < 0) {
    n = -n;
    d = -d;
  }
  if (n === 0) return { numerator: 0, denominator: 1 };

  const g = gcd(n, d);
  return { numerator: n / g, denominator: d / g };
}

export function formatFraction(n: number, d: number): string {
  if (d === 1) return String(n);
  if (n === 0) return '0';
  return `${n}/${d}`;
}

export function toMixed(value: FractionValue): MixedDisplay | null {
  const { numerator: n, denominator: d } = value;
  if (d === 0) return null;
  if (Math.abs(n) < d) {
    return {
      whole: 0,
      numerator: Math.abs(n),
      denominator: d,
      negative: n < 0,
    };
  }
  const negative = n < 0;
  const absN = Math.abs(n);
  const whole = Math.floor(absN / d);
  const rem = absN % d;
  return { whole, numerator: rem, denominator: d, negative };
}

export function formatMixed(m: MixedDisplay): string {
  const sign = m.negative ? '−' : '';
  if (m.numerator === 0) return `${sign}${m.whole}`;
  if (m.whole === 0) return `${sign}${m.numerator}/${m.denominator}`;
  return `${sign}${m.whole} ${m.numerator}/${m.denominator}`;
}

/** Convert simple or mixed parts into an improper fraction. */
export function partsToImproper(
  parts: FractionParts,
  format: FractionFormat,
): { value: FractionValue; label: string } | { error: string } {
  const den = parseInteger(parts.denominator);
  if (den == null) return { error: 'Enter a valid integer denominator.' };
  if (den === 0) return { error: 'Denominator cannot be zero.' };

  const num = parseInteger(parts.numerator);
  if (num == null) return { error: 'Enter a valid integer numerator.' };

  if (format === 'simple') {
    const simplified = simplifyFraction(num, den);
    if (!simplified) return { error: 'Invalid fraction.' };
    return {
      value: { numerator: num, denominator: den },
      label: formatFraction(
        den < 0 ? -num : num,
        Math.abs(den),
      ),
    };
  }

  const whole = parseWhole(parts.whole, false);
  if (whole == null) return { error: 'Enter a valid whole number.' };

  // Sign applies to the whole mixed number: prefer sign on whole, else numerator
  const sign =
    whole < 0 || (whole === 0 && num < 0) || (Object.is(whole, -0) && num !== 0)
      ? -1
      : 1;
  const absWhole = Math.abs(whole);
  const absNum = Math.abs(num);
  const absDen = Math.abs(den);
  const improper = absWhole * absDen + absNum;
  const signed = sign * improper;
  return {
    value: { numerator: signed, denominator: absDen },
    label: formatMixed({
      whole: absWhole,
      numerator: absNum,
      denominator: absDen,
      negative: sign < 0,
    }),
  };
}

export function addFractions(a: FractionValue, b: FractionValue): FractionValue {
  return {
    numerator: a.numerator * b.denominator + b.numerator * a.denominator,
    denominator: a.denominator * b.denominator,
  };
}

export function subtractFractions(
  a: FractionValue,
  b: FractionValue,
): FractionValue {
  return {
    numerator: a.numerator * b.denominator - b.numerator * a.denominator,
    denominator: a.denominator * b.denominator,
  };
}

function normalizeDisplay(f: FractionValue): FractionValue {
  let n = f.numerator;
  let d = f.denominator;
  if (d < 0) {
    n = -n;
    d = -d;
  }
  return { numerator: n, denominator: d };
}

export function buildAddSubFractionsResult(
  operation: FractionOp,
  format: FractionFormat,
  firstParts: FractionParts,
  secondParts: FractionParts,
): AddSubFractionsResult | { error: string } {
  const first = partsToImproper(firstParts, format);
  if ('error' in first) return { error: first.error };
  const second = partsToImproper(secondParts, format);
  if ('error' in second) return { error: second.error };

  const a = normalizeDisplay(first.value);
  const b = normalizeDisplay(second.value);

  const likeDenominators = Math.abs(a.denominator) === Math.abs(b.denominator);
  const lcd = likeDenominators
    ? Math.abs(a.denominator)
    : lcm(a.denominator, b.denominator);

  if (!Number.isSafeInteger(lcd) || lcd === 0) {
    return { error: 'Denominators are too large to combine safely.' };
  }

  const aEq = {
    numerator: a.numerator * (lcd / Math.abs(a.denominator)),
    denominator: lcd,
  };
  const bEq = {
    numerator: b.numerator * (lcd / Math.abs(b.denominator)),
    denominator: lcd,
  };

  const raw =
    operation === 'add'
      ? {
          numerator: aEq.numerator + bEq.numerator,
          denominator: lcd,
        }
      : {
          numerator: aEq.numerator - bEq.numerator,
          denominator: lcd,
        };

  // Cross-product unsimplified (for display when unlike)
  const cross =
    operation === 'add' ? addFractions(a, b) : subtractFractions(a, b);
  const unsimplified = normalizeDisplay(
    likeDenominators ? raw : normalizeDisplay(cross),
  );

  const simplified = simplifyFraction(
    unsimplified.numerator,
    unsimplified.denominator,
  );
  if (!simplified) return { error: 'Unable to simplify the result.' };

  const opSym = operation === 'add' ? '+' : '−';
  const expression = `${first.label} ${opSym} ${second.label}`;
  const simplifiedLabel =
    simplified.numerator === 0
      ? '0'
      : formatFraction(simplified.numerator, simplified.denominator);

  const mixed =
    simplified.numerator === 0 || simplified.denominator === 1
      ? null
      : toMixed(simplified);
  const mixedLabel =
    mixed && (mixed.whole > 0 || Math.abs(simplified.numerator) > simplified.denominator)
      ? formatMixed(mixed)
      : mixed && mixed.whole === 0
        ? null
        : mixed
          ? formatMixed(mixed)
          : null;

  // Prefer mixed label when improper
  let displayMixed: string | null = null;
  if (
    simplified.numerator !== 0 &&
    Math.abs(simplified.numerator) > simplified.denominator
  ) {
    const m = toMixed(simplified);
    displayMixed = m ? formatMixed(m) : null;
  }

  const steps: string[] = [
    `Step 1 — Identify the fractions: ${expression}`,
  ];

  if (format === 'mixed') {
    steps.push(
      `Step 2 — Convert to improper fractions: ${formatFraction(a.numerator, a.denominator)} and ${formatFraction(b.numerator, b.denominator)}`,
    );
  }

  if (likeDenominators) {
    steps.push(
      `Step ${steps.length + 1} — Like denominators (${a.denominator}): keep the denominator`,
    );
    steps.push(
      `Step ${steps.length + 1} — ${operation === 'add' ? 'Add' : 'Subtract'} numerators: (${a.numerator} ${opSym} ${b.numerator}) / ${a.denominator} = ${formatFraction(raw.numerator, raw.denominator)}`,
    );
  } else {
    steps.push(
      `Step ${steps.length + 1} — Find LCD: LCM(${Math.abs(a.denominator)}, ${Math.abs(b.denominator)}) = ${lcd}`,
    );
    steps.push(
      `Step ${steps.length + 1} — Convert: ${formatFraction(a.numerator, a.denominator)} = ${formatFraction(aEq.numerator, lcd)}, ${formatFraction(b.numerator, b.denominator)} = ${formatFraction(bEq.numerator, lcd)}`,
    );
    steps.push(
      `Step ${steps.length + 1} — ${operation === 'add' ? 'Add' : 'Subtract'}: ${formatFraction(aEq.numerator, lcd)} ${opSym} ${formatFraction(bEq.numerator, lcd)} = ${formatFraction(raw.numerator, lcd)}`,
    );
  }

  steps.push(
    `Step ${steps.length + 1} — Simplify: ${formatFraction(unsimplified.numerator, unsimplified.denominator)} → ${simplifiedLabel}`,
  );
  if (displayMixed) {
    steps.push(`Step ${steps.length + 1} — Mixed number: ${displayMixed}`);
  }

  const primaryResult =
    simplified.numerator === 0
      ? '0'
      : displayMixed
        ? `${simplifiedLabel} = ${displayMixed}`
        : simplifiedLabel;

  return {
    operation,
    format,
    firstLabel: first.label,
    secondLabel: second.label,
    expression,
    unsimplified,
    unsimplifiedLabel: formatFraction(
      unsimplified.numerator,
      unsimplified.denominator,
    ),
    simplified,
    simplifiedLabel,
    mixed: mixed,
    mixedLabel: displayMixed,
    lcd,
    likeDenominators,
    primaryResult,
    steps,
    secondaryLines: [
      `Operation: ${operation === 'add' ? 'Addition' : 'Subtraction'}`,
      `1st: ${first.label}`,
      `2nd: ${second.label}`,
      `Unsimplified: ${formatFraction(unsimplified.numerator, unsimplified.denominator)}`,
      `Simplified: ${simplifiedLabel}`,
      ...(displayMixed ? [`Mixed: ${displayMixed}`] : []),
      `LCD: ${lcd}`,
    ],
    explanation: `${expression} = ${simplifiedLabel}${displayMixed ? ` (${displayMixed})` : ''}`,
  };
}

export function formatResultSummary(
  result: AddSubFractionsResult,
  pageUrl: string,
): string {
  return [
    result.expression,
    `Result: ${result.primaryResult}`,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
