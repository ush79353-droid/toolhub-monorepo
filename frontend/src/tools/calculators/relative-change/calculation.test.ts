/**
 * Relative Change Calculator fixtures.
 * Run: npx tsx src/tools/calculators/relative-change/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildRelativeChangeResult,
  calculateRelativeChange,
  calculateRelativeChangePercentage,
  determineChangeDirection,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateRelativeChange } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number | null, expected: number, eps = 1e-4) {
  assert.ok(actual != null, `expected ${expected}, got null`);
  assert.ok(
    Math.abs(actual! - expected) < eps,
    `expected ~${expected}, got ${actual}`,
  );
}

approx(calculateRelativeChange(7, 15), 8 / 7);
approx(calculateRelativeChangePercentage(7, 15), 114.2857);
approx(calculateRelativeChange(75, 25), -50 / 75);
approx(calculateRelativeChangePercentage(75, 25), -66.6667);
approx(calculateRelativeChange(35, 21), -0.4);
approx(calculateRelativeChangePercentage(35, 21), -40);
approx(calculateRelativeChange(80, 75), -0.0625);
approx(calculateRelativeChangePercentage(80, 75), -6.25);
approx(calculateRelativeChange(10, 20), 1);
approx(calculateRelativeChange(20, 10), -0.5);
approx(calculateRelativeChange(10, 10), 0);
approx(calculateRelativeChange(-10, -20), -1);
approx(calculateRelativeChange(-10, -5), 0.5);
assert.equal(calculateRelativeChange(0, 10), null);

assert.equal(determineChangeDirection(1), 'increase');
assert.equal(determineChangeDirection(-1), 'decrease');
assert.equal(determineChangeDirection(0), 'none');

{
  const e = evaluateRelativeChange(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedRelative, '1.1429');
  assert.equal(e.result!.formattedPercent, '114.2857');
  assert.equal(e.result!.direction, 'increase');
}

{
  const input = createDefaultInput();
  input.initial = '0';
  input.final = '10';
  const e = evaluateRelativeChange(input);
  assert.equal(e.result, null);
  assert.ok(e.errors.initial);
}

{
  const example = buildRelativeChangeResult({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.ok(
    Math.abs(example.relativeChange - WORKED_EXAMPLE.outputs.relativeChange) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.relativeChangePercent - WORKED_EXAMPLE.outputs.relativeChangePercent,
    ) < 1e-6,
  );
  assert.equal(example.absoluteDifference, WORKED_EXAMPLE.outputs.absoluteDifference);
  assert.equal(example.direction, WORKED_EXAMPLE.outputs.direction);
  assert.equal(example.formattedRelative, WORKED_EXAMPLE.outputs.formattedRelative);
  assert.equal(example.formattedPercent, WORKED_EXAMPLE.outputs.formattedPercent);
  assert.equal(example.formattedAbsolute, WORKED_EXAMPLE.outputs.formattedAbsolute);
}

console.log('relative-change calculation.test.ts: all assertions passed');
