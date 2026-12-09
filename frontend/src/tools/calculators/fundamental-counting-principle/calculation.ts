/**
 * Fundamental Counting Principle — BigInt product of positive integers (pure).
 */

import {
  DISCLAIMER,
  MAX_CHOICE,
  MODEL_NOTE,
  type FcpResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export type ParseChoiceOk = { ok: true; value: number };
export type ParseChoiceErr = {
  ok: false;
  reason: 'empty' | 'invalid' | 'zero' | 'negative' | 'decimal' | 'too_large';
};

export function parsePositiveInt(raw: string): ParseChoiceOk | ParseChoiceErr {
  const t = raw.trim().replace(/,/g, '').replace(/\s+/g, '');
  if (!t) return { ok: false, reason: 'empty' };
  if (/[.]/.test(t) || /e/i.test(t)) return { ok: false, reason: 'decimal' };
  if (!/^-?\d+$/.test(t)) return { ok: false, reason: 'invalid' };
  if (t.startsWith('-')) return { ok: false, reason: 'negative' };
  const digits = t.replace(/^0+(?=\d)/, '') || '0';
  if (digits.length > 9) return { ok: false, reason: 'too_large' };
  const n = Number(digits);
  if (!Number.isSafeInteger(n)) return { ok: false, reason: 'invalid' };
  if (n === 0) return { ok: false, reason: 'zero' };
  if (n < 0) return { ok: false, reason: 'negative' };
  if (n > MAX_CHOICE) return { ok: false, reason: 'too_large' };
  return { ok: true, value: n };
}

export function calculateCountingPrinciple(values: readonly number[]): bigint {
  if (!Array.isArray(values) || values.length === 0) {
    throw new Error('Please add at least one stage.');
  }
  let product = 1n;
  for (const value of values) {
    if (!Number.isSafeInteger(value) || value <= 0) {
      throw new Error('Every stage must contain a positive whole number.');
    }
    product *= BigInt(value);
  }
  return product;
}

export function formatBigIntGrouped(value: bigint): string {
  const s = value.toString();
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function generateFormula(values: readonly number[]): string {
  return values.join(' × ');
}

export function generateCalculationSteps(values: readonly number[]): string[] {
  const steps: string[] = [
    `Step 1 — Identify choices at each stage: ${values
      .map((v, i) => `n${i + 1}=${v}`)
      .join(', ')}`,
    `Step 2 — Apply the Fundamental Counting Principle: N = ${generateFormula(values)}`,
  ];

  if (values.length === 1) {
    steps.push(`Step 3 — Single stage: N = ${values[0]}`);
    steps.push(`Final answer: N = ${values[0]}`);
    return steps;
  }

  let running = BigInt(values[0]!);
  let stepNum = 3;
  for (let i = 1; i < values.length; i++) {
    const next = BigInt(values[i]!);
    const before = running;
    running *= next;
    steps.push(
      `Step ${stepNum} — Multiply: ${formatBigIntGrouped(before)} × ${values[i]} = ${formatBigIntGrouped(running)}`,
    );
    stepNum += 1;
  }
  steps.push(`Final answer: N = ${formatBigIntGrouped(running)}`);
  return steps;
}

export function buildFcpResult(values: readonly number[]): FcpResult {
  const productBig = calculateCountingPrinciple(values);
  const product = productBig.toString();
  const productGrouped = formatBigIntGrouped(productBig);
  const formula = generateFormula(values);
  const steps = generateCalculationSteps(values);

  return {
    values,
    product,
    productGrouped,
    formula,
    stageCount: values.length,
    primaryResult: `N = ${formula} = ${productGrouped}`,
    steps,
    secondaryLines: [
      `Stages: ${values.length}`,
      `Choices: ${values.join(', ')}`,
      `Total outcomes: ${productGrouped}`,
    ],
    explanation: `There are ${productGrouped} possible ways to make one selection from each of the ${values.length} stage${values.length === 1 ? '' : 's'}.`,
  };
}

export function formatResultSummary(result: FcpResult, pageUrl: string): string {
  return [result.primaryResult, ...result.secondaryLines, pageUrl]
    .filter(Boolean)
    .join('\n');
}
