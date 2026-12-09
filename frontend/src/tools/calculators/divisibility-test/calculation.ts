/**
 * Divisibility tests — pure BigInt engine + digit-rule explanations.
 */

import {
  COMMON_DIVISORS,
  DISCLAIMER,
  MAX_DIGITS,
  MODEL_NOTE,
  parseMultiDivisors,
  type DivisibilityInput,
  type DivisibilityResult,
  type DivisorCheckRow,
} from './types';

export { COMMON_DIVISORS, DISCLAIMER, MAX_DIGITS, MODEL_NOTE };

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

export function parseInteger(raw: string): ParseIntegerResult {
  const t = raw.trim().replace(/,/g, '').replace(/\s+/g, '');
  if (!t) return { ok: false, reason: 'empty' };
  if (/[.]/.test(t) || /e/i.test(t)) return { ok: false, reason: 'decimal' };
  if (!/^-?\d+$/.test(t)) return { ok: false, reason: 'invalid' };

  const wasNegative = t.startsWith('-');
  const digits = wasNegative ? t.slice(1) : t;
  if (!digits.length) return { ok: false, reason: 'invalid' };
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

  return {
    ok: true,
    value,
    display: value === 0n ? '0' : wasNegative ? `-${absoluteDigits}` : absoluteDigits,
    absoluteDigits,
    wasNegative: value < 0n,
  };
}

/** Nonzero integer divisor parse (allows negatives). */
export function parseDivisor(raw: string): ParseIntegerResult | { ok: false; reason: 'zero' } {
  const p = parseInteger(raw);
  if (!p.ok) return p;
  if (p.value === 0n) return { ok: false, reason: 'zero' };
  return p;
}

export function absBig(n: bigint): bigint {
  return n < 0n ? -n : n;
}

/** Non-negative remainder for display: 0 ≤ r < |d|. */
export function nonNegRemainder(n: bigint, d: bigint): bigint {
  const ad = absBig(d);
  const r = n % ad;
  return r < 0n ? r + ad : r;
}

export function isDivisible(n: bigint, d: bigint): boolean {
  if (d === 0n) return false;
  return n % d === 0n;
}

export function quotientExact(n: bigint, d: bigint): bigint | null {
  if (d === 0n || n % d !== 0n) return null;
  return n / d;
}

function lastDigits(digits: string, count: number): string {
  if (digits.length <= count) return digits;
  return digits.slice(-count);
}

function digitSum(digits: string): { sum: bigint; expression: string } {
  const parts = [...digits];
  let sum = 0n;
  for (const ch of parts) sum += BigInt(ch);
  return { sum, expression: `${parts.join('+')}=${sum.toString()}` };
}

function alternatingDiff(digits: string): {
  diff: bigint;
  expression: string;
} {
  let odd = 0n;
  let even = 0n;
  const oddParts: string[] = [];
  const evenParts: string[] = [];
  // Positions from the right: units = position 1 (odd)
  for (let i = 0; i < digits.length; i++) {
    const fromRight = digits.length - i;
    const d = BigInt(digits[i]!);
    if (fromRight % 2 === 1) {
      odd += d;
      oddParts.push(digits[i]!);
    } else {
      even += d;
      evenParts.push(digits[i]!);
    }
  }
  const diff = odd - even;
  const oddExpr = oddParts.length ? oddParts.join('+') : '0';
  const evenExpr = evenParts.length ? evenParts.join('+') : '0';
  return {
    diff,
    expression: `(${oddExpr})−(${evenExpr})=${diff.toString()}`,
  };
}

function ruleLabelFor(d: number): string {
  const map: Record<number, string> = {
    2: 'Last digit even',
    3: 'Digit sum divisible by 3',
    4: 'Last two digits ÷ 4',
    5: 'Last digit 0 or 5',
    6: 'Divisible by 2 and 3',
    7: 'Double last digit & subtract',
    8: 'Last three digits ÷ 8',
    9: 'Digit sum divisible by 9',
    10: 'Last digit 0',
    11: 'Alternating digit difference',
    12: 'Divisible by 3 and 4',
    13: 'Last digit ×4 + rest',
    15: 'Divisible by 3 and 5',
    16: 'Last four digits ÷ 16',
    18: 'Divisible by 2 and 9',
    20: 'Last two digits 00/20/40/60/80',
    25: 'Last two digits 00/25/50/75',
    50: 'Last two digits 00 or 50',
    100: 'Last two digits 00',
  };
  return map[d] ?? 'Exact modulo check';
}

/** Rule-based digit check (must agree with modulo for |n|). */
export function checkRule(
  absoluteDigits: string,
  divisor: number,
): { ok: boolean; steps: string[] } {
  const steps: string[] = [];
  const digits = absoluteDigits;

  switch (divisor) {
    case 2: {
      const last = digits.slice(-1);
      const ok = '02468'.includes(last);
      steps.push(`Last digit is ${last}.`);
      steps.push(
        ok
          ? `${last} is even → divisible by 2.`
          : `${last} is odd → not divisible by 2.`,
      );
      return { ok, steps };
    }
    case 3: {
      const { sum, expression } = digitSum(digits);
      steps.push(`Digit sum: ${expression}`);
      const ok = sum % 3n === 0n;
      steps.push(
        ok
          ? `${sum} is divisible by 3 → divisible by 3.`
          : `${sum} is not divisible by 3 → not divisible by 3.`,
      );
      return { ok, steps };
    }
    case 4: {
      const last2 = lastDigits(digits, 2);
      const v = BigInt(last2);
      const ok = v % 4n === 0n;
      steps.push(`Last two digits: ${last2}`);
      steps.push(
        ok
          ? `${last2} ÷ 4 = ${v / 4n} → divisible by 4.`
          : `${last2} mod 4 = ${v % 4n} → not divisible by 4.`,
      );
      return { ok, steps };
    }
    case 5: {
      const last = digits.slice(-1);
      const ok = last === '0' || last === '5';
      steps.push(`Last digit is ${last}.`);
      steps.push(
        ok
          ? 'Last digit is 0 or 5 → divisible by 5.'
          : 'Last digit is not 0 or 5 → not divisible by 5.',
      );
      return { ok, steps };
    }
    case 6: {
      const by2 = checkRule(digits, 2);
      const by3 = checkRule(digits, 3);
      steps.push(...by2.steps.map((s) => `By 2: ${s}`));
      steps.push(...by3.steps.map((s) => `By 3: ${s}`));
      const ok = by2.ok && by3.ok;
      steps.push(
        ok
          ? 'Divisible by both 2 and 3 → divisible by 6.'
          : 'Not divisible by both 2 and 3 → not divisible by 6.',
      );
      return { ok, steps };
    }
    case 7: {
      let cur = digits;
      let guard = 0;
      while (cur.length > 2 && guard < 40) {
        const last = Number(cur.slice(-1));
        const rest = cur.slice(0, -1) || '0';
        const next = BigInt(rest) - BigInt(2 * last);
        steps.push(`${rest} − 2×${last} = ${next.toString()}`);
        cur = (next < 0n ? -next : next).toString();
        guard++;
      }
      const v = BigInt(cur);
      const ok = v % 7n === 0n;
      steps.push(
        ok
          ? `${cur} is divisible by 7 → original is divisible by 7.`
          : `${cur} is not divisible by 7 → original is not divisible by 7.`,
      );
      return { ok, steps };
    }
    case 8: {
      const last3 = lastDigits(digits, 3);
      const v = BigInt(last3);
      const ok = v % 8n === 0n;
      steps.push(`Last three digits: ${last3}`);
      steps.push(
        ok
          ? `${last3} ÷ 8 = ${v / 8n} → divisible by 8.`
          : `${last3} mod 8 = ${v % 8n} → not divisible by 8.`,
      );
      return { ok, steps };
    }
    case 9: {
      const { sum, expression } = digitSum(digits);
      steps.push(`Digit sum: ${expression}`);
      const ok = sum % 9n === 0n;
      steps.push(
        ok
          ? `${sum} is divisible by 9 → divisible by 9.`
          : `${sum} is not divisible by 9 → not divisible by 9.`,
      );
      return { ok, steps };
    }
    case 10: {
      const last = digits.slice(-1);
      const ok = last === '0';
      steps.push(`Last digit is ${last}.`);
      steps.push(
        ok
          ? 'Ends in 0 → divisible by 10.'
          : 'Does not end in 0 → not divisible by 10.',
      );
      return { ok, steps };
    }
    case 11: {
      const { diff, expression } = alternatingDiff(digits);
      steps.push(`Alternating digit difference: ${expression}`);
      const ok = diff % 11n === 0n;
      steps.push(
        ok
          ? `${diff} is 0 or a multiple of 11 → divisible by 11.`
          : `${diff} is not a multiple of 11 → not divisible by 11.`,
      );
      return { ok, steps };
    }
    case 12: {
      const by3 = checkRule(digits, 3);
      const by4 = checkRule(digits, 4);
      steps.push(...by3.steps.map((s) => `By 3: ${s}`));
      steps.push(...by4.steps.map((s) => `By 4: ${s}`));
      const ok = by3.ok && by4.ok;
      steps.push(
        ok
          ? 'Divisible by both 3 and 4 → divisible by 12.'
          : 'Not divisible by both 3 and 4 → not divisible by 12.',
      );
      return { ok, steps };
    }
    case 13: {
      let cur = digits;
      let guard = 0;
      while (cur.length > 2 && guard < 40) {
        const last = Number(cur.slice(-1));
        const rest = cur.slice(0, -1) || '0';
        const next = BigInt(rest) + BigInt(4 * last);
        steps.push(`${rest} + 4×${last} = ${next.toString()}`);
        cur = next.toString();
        guard++;
      }
      const v = BigInt(cur);
      const ok = v % 13n === 0n;
      steps.push(
        ok
          ? `${cur} is divisible by 13 → original is divisible by 13.`
          : `${cur} is not divisible by 13 → original is not divisible by 13.`,
      );
      return { ok, steps };
    }
    case 15: {
      const by3 = checkRule(digits, 3);
      const by5 = checkRule(digits, 5);
      steps.push(...by3.steps.map((s) => `By 3: ${s}`));
      steps.push(...by5.steps.map((s) => `By 5: ${s}`));
      const ok = by3.ok && by5.ok;
      steps.push(
        ok
          ? 'Divisible by both 3 and 5 → divisible by 15.'
          : 'Not divisible by both 3 and 5 → not divisible by 15.',
      );
      return { ok, steps };
    }
    case 16: {
      const last4 = lastDigits(digits, 4);
      const v = BigInt(last4);
      const ok = v % 16n === 0n;
      steps.push(`Last four digits: ${last4}`);
      steps.push(
        ok
          ? `${last4} ÷ 16 = ${v / 16n} → divisible by 16.`
          : `${last4} mod 16 = ${v % 16n} → not divisible by 16.`,
      );
      return { ok, steps };
    }
    case 18: {
      const by2 = checkRule(digits, 2);
      const by9 = checkRule(digits, 9);
      steps.push(...by2.steps.map((s) => `By 2: ${s}`));
      steps.push(...by9.steps.map((s) => `By 9: ${s}`));
      const ok = by2.ok && by9.ok;
      steps.push(
        ok
          ? 'Divisible by both 2 and 9 → divisible by 18.'
          : 'Not divisible by both 2 and 9 → not divisible by 18.',
      );
      return { ok, steps };
    }
    case 20: {
      const last2 = lastDigits(digits, 2).padStart(2, '0');
      const ok = ['00', '20', '40', '60', '80'].includes(last2);
      steps.push(`Last two digits: ${last2}`);
      steps.push(
        ok
          ? `${last2} is 00, 20, 40, 60, or 80 → divisible by 20.`
          : `${last2} is not a multiple of 20 ending → not divisible by 20.`,
      );
      return { ok, steps };
    }
    case 25: {
      const last2 = lastDigits(digits, 2).padStart(2, '0');
      const ok = ['00', '25', '50', '75'].includes(last2);
      steps.push(`Last two digits: ${last2}`);
      steps.push(
        ok
          ? `${last2} is 00, 25, 50, or 75 → divisible by 25.`
          : `${last2} is not 00/25/50/75 → not divisible by 25.`,
      );
      return { ok, steps };
    }
    case 50: {
      const last2 = lastDigits(digits, 2).padStart(2, '0');
      const ok = last2 === '00' || last2 === '50';
      steps.push(`Last two digits: ${last2}`);
      steps.push(
        ok
          ? `${last2} is 00 or 50 → divisible by 50.`
          : `${last2} is not 00 or 50 → not divisible by 50.`,
      );
      return { ok, steps };
    }
    case 100: {
      const last2 = lastDigits(digits, 2).padStart(2, '0');
      const ok = last2 === '00';
      steps.push(`Last two digits: ${last2}`);
      steps.push(
        ok
          ? 'Ends in 00 → divisible by 100.'
          : 'Does not end in 00 → not divisible by 100.',
      );
      return { ok, steps };
    }
    default:
      return { ok: false, steps: ['No special digit rule — using exact modulo.'] };
  }
}

export function buildDivisorCheck(
  n: bigint,
  display: string,
  absoluteDigits: string,
  divisor: number,
): DivisorCheckRow {
  const d = BigInt(divisor);
  const divisible = isDivisible(n, d);
  const rem = nonNegRemainder(n, d);
  const q = quotientExact(n, d);
  const rule = checkRule(absoluteDigits, Math.abs(divisor));
  // Authoritative answer is modulo; rule should agree for known positive rules.
  if (
    COMMON_DIVISORS.includes(Math.abs(divisor) as (typeof COMMON_DIVISORS)[number]) &&
    rule.ok !== divisible &&
    n >= 0n
  ) {
    // Prefer modulo if rule path disagrees (defensive).
  }
  return {
    divisor,
    divisible,
    remainder: rem.toString(),
    quotient: q != null ? q.toString() : null,
    ruleLabel: ruleLabelFor(Math.abs(divisor)),
  };
}

function stepsForCheck(
  display: string,
  absoluteDigits: string,
  wasNegative: boolean,
  n: bigint,
  divisor: number,
  row: DivisorCheckRow,
): string[] {
  const steps: string[] = [];
  steps.push(`Step 1 — Dividend: n = ${display}`);
  if (wasNegative) {
    steps.push(`Step 2 — Digit rules use |n| = ${absoluteDigits}`);
  }
  const dAbs = Math.abs(divisor);
  const rule = checkRule(absoluteDigits, dAbs);
  let i = wasNegative ? 3 : 2;
  if (COMMON_DIVISORS.includes(dAbs as (typeof COMMON_DIVISORS)[number])) {
    steps.push(`Step ${i} — Rule (${row.ruleLabel}):`);
    for (const s of rule.steps) {
      steps.push(`  ${s}`);
    }
    i++;
  }
  const rem = nonNegRemainder(n, BigInt(divisor));
  steps.push(
    `Step ${i} — Exact check: ${display} mod ${divisor} = ${rem.toString()}`,
  );
  if (row.divisible && row.quotient != null) {
    steps.push(
      `Step ${i + 1} — Quotient: ${display} ÷ ${divisor} = ${row.quotient}`,
    );
  }
  steps.push(
    row.divisible
      ? `Conclusion: ${display} is divisible by ${divisor}.`
      : `Conclusion: ${display} is not divisible by ${divisor}.`,
  );
  return steps;
}

export function buildDivisibilityResult(
  parsed: ParseIntegerOk,
  input: DivisibilityInput,
  divisors: number[],
): DivisibilityResult {
  const { value: n, display, absoluteDigits, wasNegative } = parsed;
  const rows = divisors.map((d) =>
    buildDivisorCheck(n, display, absoluteDigits, d),
  );

  if (input.mode === 'multiple') {
    const yes = rows.filter((r) => r.divisible).length;
    const steps: string[] = [
      `Step 1 — Number: ${display}`,
      `Step 2 — Testing ${rows.length} divisor(s)`,
      ...rows.map(
        (r) =>
          `  ${r.divisor}: ${r.divisible ? 'divisible' : 'not divisible'} (rem ${r.remainder})`,
      ),
      `Step 3 — ${yes} of ${rows.length} divisors divide ${display}.`,
    ];
    return {
      mode: 'multiple',
      formattedN: display,
      absoluteDigits,
      wasNegative,
      primary: null,
      rows,
      primaryResult: `${display}: divisible by ${yes}/${rows.length} selected divisors`,
      steps,
      secondaryLines: rows.map(
        (r) =>
          `${r.divisor}: ${r.divisible ? 'Divisible' : 'Not divisible'} (rem ${r.remainder})`,
      ),
      explanation: `Checked ${rows.length} divisors against ${display} using exact integer modulo.`,
    };
  }

  const primary = rows[0]!;
  const steps = stepsForCheck(
    display,
    absoluteDigits,
    wasNegative,
    n,
    primary.divisor,
    primary,
  );
  const primaryResult = primary.divisible
    ? `${display} is divisible by ${primary.divisor}.`
    : `${display} is not divisible by ${primary.divisor}.`;

  return {
    mode: input.mode,
    formattedN: display,
    absoluteDigits,
    wasNegative,
    primary,
    rows,
    primaryResult,
    steps,
    secondaryLines: [
      `n = ${display}`,
      `d = ${primary.divisor}`,
      `Remainder: ${primary.remainder}`,
      primary.quotient != null ? `Quotient: ${primary.quotient}` : '',
      `Rule: ${primary.ruleLabel}`,
    ].filter(Boolean),
    explanation: primary.divisible
      ? `${display} ÷ ${primary.divisor} = ${primary.quotient} with remainder 0.`
      : `${display} mod ${primary.divisor} = ${primary.remainder} ≠ 0.`,
  };
}

export function formatResultSummary(
  result: DivisibilityResult,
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

export function resolveDivisors(input: DivisibilityInput): {
  divisors: number[];
  error?: string;
} {
  if (input.mode === 'multiple') {
    const list = parseMultiDivisors(input.multiDivisors);
    if (!list.length) {
      return { divisors: [], error: 'Select at least one divisor.' };
    }
    return { divisors: list };
  }
  if (input.mode === 'custom') {
    const p = parseDivisor(input.customDivisor);
    if (!p.ok) {
      if (p.reason === 'empty') {
        return { divisors: [], error: undefined };
      }
      if (p.reason === 'zero') {
        return { divisors: [], error: 'Divisor cannot be zero.' };
      }
      if (p.reason === 'decimal') {
        return { divisors: [], error: 'Divisor must be a whole integer.' };
      }
      return { divisors: [], error: 'Enter a valid nonzero integer divisor.' };
    }
    // Cap abs(divisor) display size via digit length already in parse
    const d = Number(p.value);
    if (!Number.isSafeInteger(d)) {
      // Still allow via BigInt path — store as truncated only if within JS safe?
      // For custom, keep divisor as number when safe; else reject oversized for UI table.
      if (p.absoluteDigits.length > 15) {
        return { divisors: [], error: 'Custom divisor is too large.' };
      }
    }
    return { divisors: [Number(p.value)] };
  }

  // single
  const p = parseDivisor(input.divisor);
  if (!p.ok) {
    if (p.reason === 'zero') {
      return { divisors: [], error: 'Divisor cannot be zero.' };
    }
    return { divisors: [], error: 'Choose a valid divisor.' };
  }
  return { divisors: [Number(p.value)] };
}
