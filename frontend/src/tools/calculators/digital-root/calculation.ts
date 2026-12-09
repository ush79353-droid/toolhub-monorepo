/**
 * Digital root — pure BigInt engine (digit sum + mod-9 shortcut).
 */

import {
  DISCLAIMER,
  MAX_DIGITS,
  MODEL_NOTE,
  type DigitReductionStep,
  type DigitalRootResult,
} from './types';

export { DISCLAIMER, MAX_DIGITS, MODEL_NOTE };

export type ParseIntegerOk = {
  ok: true;
  value: bigint;
  display: string;
  absoluteDigits: string;
  wasNegative: boolean;
};

export type ParseIntegerErr = {
  ok: false;
  reason: 'empty' | 'invalid' | 'decimal' | 'too_large';
};

export type ParseIntegerResult = ParseIntegerOk | ParseIntegerErr;

/**
 * Strict integer parse. Rejects decimals, scientific notation, and non-digits.
 * Does not silently truncate fractional input.
 */
export function parseInteger(raw: string): ParseIntegerResult {
  const t = raw.trim().replace(/,/g, '').replace(/\s+/g, '');
  if (!t) return { ok: false, reason: 'empty' };

  if (/[.]/.test(t) || /e/i.test(t)) {
    return { ok: false, reason: 'decimal' };
  }

  if (!/^-?\d+$/.test(t)) {
    return { ok: false, reason: 'invalid' };
  }

  const wasNegative = t.startsWith('-');
  const digits = wasNegative ? t.slice(1) : t;
  if (!digits.length) return { ok: false, reason: 'invalid' };

  // Strip leading zeros for digit count / abs display, keep "0" for zero.
  const absoluteDigits = digits.replace(/^0+(?=\d)/, '') || '0';
  if (absoluteDigits.length > MAX_DIGITS) {
    return { ok: false, reason: 'too_large' };
  }

  let value: bigint;
  try {
    value = BigInt(wasNegative ? `-${absoluteDigits}` : absoluteDigits);
  } catch {
    return { ok: false, reason: 'invalid' };
  }

  const display =
    value === 0n ? '0' : wasNegative ? `-${absoluteDigits}` : absoluteDigits;

  return {
    ok: true,
    value,
    display,
    absoluteDigits: value < 0n ? absoluteDigits : absoluteDigits,
    wasNegative: value < 0n,
  };
}

/** Sum of decimal digits of a non-negative digit string. */
export function calculateDigitSum(digits: string): {
  sum: bigint;
  expression: string;
} {
  const parts: string[] = [];
  let sum = 0n;
  for (const ch of digits) {
    const d = BigInt(ch);
    sum += d;
    parts.push(ch);
  }
  return {
    sum,
    expression: `${parts.join('+')}=${sum.toString()}`,
  };
}

/**
 * Mod-9 shortcut for non-negative n:
 * dr(0)=0; dr(n)=1+((n-1) mod 9) for n>0.
 */
export function calculateDigitalRootByModulo(n: bigint): number {
  const abs = n < 0n ? -n : n;
  if (abs === 0n) return 0;
  return Number(1n + ((abs - 1n) % 9n));
}

/** Repeated digit addition until a single digit (0–9). */
export function calculateDigitalRootByDigitSum(absoluteDigits: string): {
  root: number;
  steps: DigitReductionStep[];
} {
  const steps: DigitReductionStep[] = [];
  let current = absoluteDigits.replace(/^0+(?=\d)/, '') || '0';

  if (current.length === 1) {
    return { root: Number(current), steps };
  }

  while (current.length > 1) {
    const { sum, expression } = calculateDigitSum(current);
    const sumStr = sum.toString();
    steps.push({ from: current, expression, sum: sumStr });
    current = sumStr;
  }

  return { root: Number(current), steps };
}

export function calculateDigitalRoot(n: bigint): number {
  return calculateDigitalRootByModulo(n);
}

/** Possible digital roots of perfect squares (positive): 1, 4, 7, 9. */
export function checkDigitalRootOfSquare(root: number): boolean {
  return root === 1 || root === 4 || root === 7 || root === 9;
}

export function buildDigitalRootResult(
  parsed: ParseIntegerOk,
): DigitalRootResult {
  const { display, absoluteDigits, wasNegative, value } = parsed;
  const byDigits = calculateDigitalRootByDigitSum(absoluteDigits);
  const moduloRoot = calculateDigitalRootByModulo(value);
  const digitalRoot = byDigits.root;
  const methodsAgree = digitalRoot === moduloRoot;

  const steps: string[] = [];
  if (wasNegative) {
    steps.push(
      `Step 1 — Use the absolute value: |${display}| = ${absoluteDigits}`,
    );
  } else {
    steps.push(`Step 1 — Identify the integer: n = ${display}`);
  }

  if (byDigits.steps.length === 0) {
    steps.push(
      `Step 2 — Already a single digit: digital root = ${digitalRoot}`,
    );
  } else {
    byDigits.steps.forEach((s, i) => {
      const label = wasNegative ? i + 2 : i + 2;
      steps.push(`Step ${label} — Add digits: ${s.expression}`);
    });
    const last = wasNegative
      ? byDigits.steps.length + 2
      : byDigits.steps.length + 2;
    steps.push(
      `Step ${last} — Stop at one digit: digital root = ${digitalRoot}`,
    );
  }

  steps.push(
    `Check (mod 9): dr = 1 + ((|n| − 1) mod 9) = ${moduloRoot}${
      methodsAgree ? ' ✓' : ' (mismatch)'
    }`,
  );

  const primaryResult = `Digital root of ${display} = ${digitalRoot}`;

  return {
    formattedInput: display,
    absoluteValue: absoluteDigits,
    wasNegative,
    digitalRoot,
    moduloRoot,
    methodsAgree,
    reductionSteps: byDigits.steps,
    stepCount: byDigits.steps.length,
    primaryResult,
    steps,
    secondaryLines: [
      `Input: ${display}`,
      wasNegative ? `Absolute value: ${absoluteDigits}` : '',
      `Digital root: ${digitalRoot}`,
      `Mod-9 formula: ${moduloRoot}`,
      `Reduction steps: ${byDigits.steps.length}`,
      methodsAgree ? 'Digit-sum and mod-9 agree' : 'Methods disagree — check input',
    ].filter(Boolean),
    explanation:
      digitalRoot === 0
        ? 'dr(0) = 0.'
        : `Repeated digit sums of ${wasNegative ? absoluteDigits : display} yield ${digitalRoot}, matching 1 + ((|n| − 1) mod 9).`,
  };
}

export function formatResultSummary(
  result: DigitalRootResult,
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
