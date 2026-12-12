/**
 * Percentage Change Calculator fixtures.
 * Run: npx tsx src/tools/calculators/percentage-change/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildPercentageChangeResult,
  calculateAbsoluteChange,
  calculateFinalAfterChange,
  calculateOriginalFromFinal,
  calculatePercentageChange,
  calculatePercentageDecrease,
  calculatePercentageDifference,
  calculatePercentageIncrease,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluatePercentageChange } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(a: number | null, b: number, tol = 0.01) {
  assert.ok(a != null);
  assert.ok(Math.abs(a! - b) < tol, `${a} ≉ ${b}`);
}

// Percentage change
assert.equal(calculatePercentageChange(100, 150), 50);
assert.equal(calculatePercentageChange(100, 125), 25);
assert.equal(calculatePercentageChange(200, 150), -25);
assert.equal(calculatePercentageChange(500, 400), -20);
assert.equal(calculatePercentageChange(80, 100), 25);
assert.equal(calculatePercentageChange(100, 100), 0);
assert.equal(calculatePercentageChange(0, 10), null);

// Increase / decrease
assert.equal(calculatePercentageIncrease(100, 150), 50);
assert.equal(calculatePercentageIncrease(200, 250), 25);
assert.equal(calculatePercentageIncrease(80, 100), 25);
assert.equal(calculatePercentageDecrease(200, 150), 25);
assert.equal(calculatePercentageDecrease(100, 75), 25);
assert.equal(calculatePercentageDecrease(500, 400), 20);

// Absolute
assert.equal(calculateAbsoluteChange(100, 150), 50);

// Difference
approx(calculatePercentageDifference(100, 150), 40);
approx(calculatePercentageDifference(80, 100), 22.22);
assert.equal(calculatePercentageDifference(100, 100), 0);

// Reverse
assert.equal(calculateOriginalFromFinal(150, 50, 'increase'), 100);
assert.equal(calculateOriginalFromFinal(75, 25, 'decrease'), 100);

// Final after change
assert.equal(calculateFinalAfterChange(100, 50, 'increase'), 150);
assert.equal(calculateFinalAfterChange(100, 25, 'decrease'), 75);
assert.equal(calculateFinalAfterChange(100, 100, 'decrease'), null);

// Default evaluate 100→150
{
  const e = evaluatePercentageChange(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedPrimary, '+50.00');
  assert.equal(e.result!.direction, 'increase');
}

// Zero original rejected
{
  const input = createDefaultInput();
  input.fields.change = { a: '0', b: '10', direction: 'increase' };
  const e = evaluatePercentageChange(input);
  assert.equal(e.result, null);
  assert.ok(e.errors.a);
}

// Reverse mode
{
  const r = buildPercentageChangeResult({
    mode: 'reverse',
    a: 150,
    b: 50,
    direction: 'increase',
    precision: 2,
  });
  assert.ok(r);
  assert.equal(r!.formattedPrimary, '100.00');
}

// Negative original still computes when non-zero
assert.equal(calculatePercentageChange(-50, -25), -50);

{
  const example = calculatePercentageChange(
    WORKED_EXAMPLE.inputs.original,
    WORKED_EXAMPLE.inputs.next,
  );
  assert.equal(example, WORKED_EXAMPLE.outputs.percentageChange);
  assert.equal(
    calculateAbsoluteChange(
      WORKED_EXAMPLE.inputs.original,
      WORKED_EXAMPLE.inputs.next,
    ),
    WORKED_EXAMPLE.outputs.absoluteChange,
  );
  const built = buildPercentageChangeResult({
    mode: 'change',
    a: WORKED_EXAMPLE.inputs.original,
    b: WORKED_EXAMPLE.inputs.next,
    direction: 'increase',
    precision: 2,
  });
  assert.ok(built);
  assert.equal(built!.formattedPrimary, WORKED_EXAMPLE.outputs.formattedPrimary);
}

console.log('percentage-change calculation.test.ts: all assertions passed');
