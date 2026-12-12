/**
 * Time Percentage Calculator fixtures.
 * Run: npx tsx src/tools/calculators/time-percentage/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildTimePercentageResult,
  calculateTimePercentage,
  convertTimeToSeconds,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateTimePercentage } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number | null, expected: number, eps = 1e-4) {
  assert.ok(actual != null, `expected ${expected}, got null`);
  assert.ok(
    Math.abs(actual! - expected) < eps,
    `expected ~${expected}, got ${actual}`,
  );
}

approx(calculateTimePercentage(2, 'hours', 8, 'hours'), 25);
approx(calculateTimePercentage(90, 'minutes', 3, 'hours'), 50);
approx(calculateTimePercentage(1, 'hours', 24, 'hours'), 4.1667);
approx(calculateTimePercentage(30, 'minutes', 2, 'hours'), 25);
approx(calculateTimePercentage(45, 'minutes', 1, 'hours'), 75);
approx(calculateTimePercentage(4, 'hours', 8, 'hours'), 50);
approx(calculateTimePercentage(10, 'hours', 5, 'hours'), 200);
approx(calculateTimePercentage(0, 'hours', 8, 'hours'), 0);
assert.equal(calculateTimePercentage(2, 'hours', 0, 'hours'), null);

assert.equal(convertTimeToSeconds(2, 'hours'), 7200);
assert.equal(convertTimeToSeconds(8, 'hours'), 28_800);
assert.equal(convertTimeToSeconds(1, 'days'), 86_400);
assert.equal(convertTimeToSeconds(1, 'weeks'), 604_800);
assert.equal(convertTimeToSeconds(1, 'months'), 30 * 86_400);
assert.equal(convertTimeToSeconds(1, 'years'), 365 * 86_400);

{
  const e = evaluateTimePercentage(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedPrimary, '25.00');
}

{
  const input = createDefaultInput();
  input.firstAmount = '90';
  input.firstUnit = 'minutes';
  input.secondAmount = '3';
  input.secondUnit = 'hours';
  const e = evaluateTimePercentage(input);
  assert.ok(e.result);
  assert.equal(e.result!.formattedPrimary, '50.00');
}

{
  const input = createDefaultInput();
  input.secondAmount = '0';
  const e = evaluateTimePercentage(input);
  assert.equal(e.result, null);
  assert.ok(e.errors.secondAmount);
}

{
  const worked = buildTimePercentageResult({ ...WORKED_EXAMPLE.inputs });
  assert.ok(worked);
  assert.equal(worked!.percentage, WORKED_EXAMPLE.outputs.percentage);
  assert.equal(worked!.firstSeconds, WORKED_EXAMPLE.outputs.firstSeconds);
  assert.equal(worked!.secondSeconds, WORKED_EXAMPLE.outputs.secondSeconds);
  assert.equal(worked!.formattedPrimary, WORKED_EXAMPLE.outputs.formattedPrimary);
  assert.equal(worked!.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('time-percentage calculation.test.ts: all assertions passed');
