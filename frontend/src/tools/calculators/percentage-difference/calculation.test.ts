/**
 * Percentage Difference Calculator fixtures.
 * Run: npx tsx src/tools/calculators/percentage-difference/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildPercentageDifferenceResult,
  calculateAbsoluteDifference,
  calculateAverageMagnitude,
  calculatePercentageDifference,
  formatFixed,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluatePercentageDifference } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number | null, expected: number, eps = 1e-6) {
  assert.ok(actual != null, `expected ${expected}, got null`);
  assert.ok(
    Math.abs(actual! - expected) < eps,
    `expected ~${expected}, got ${actual}`,
  );
}

approx(calculatePercentageDifference(80, 100), 22.222222);
approx(calculatePercentageDifference(50, 75), 40);
approx(calculatePercentageDifference(100, 100), 0);
approx(calculatePercentageDifference(20, 30), 40);
approx(calculatePercentageDifference(200, 250), 22.222222);
approx(calculatePercentageDifference(40, 60), 40);
approx(calculatePercentageDifference(10, 15), 40);
approx(calculatePercentageDifference(0, 100), 200);
approx(calculatePercentageDifference(100, 0), 200);
approx(calculatePercentageDifference(-10, -20), 66.666666);
approx(calculatePercentageDifference(-10, 10), 200);
assert.equal(calculatePercentageDifference(0, 0), null);

assert.equal(calculateAbsoluteDifference(80, 100), 20);
assert.equal(calculateAverageMagnitude(80, 100), 90);
assert.equal(calculateAverageMagnitude(-10, 10), 10);

{
  const e = evaluatePercentageDifference(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedPrimary, '22.22');
  assert.equal(e.result!.formattedAbsolute, '20.00');
  assert.equal(e.result!.formattedAverage, '90.00');
}

{
  const input = createDefaultInput();
  input.first = '0';
  input.second = '0';
  const e = evaluatePercentageDifference(input);
  assert.equal(e.result, null);
  assert.ok(e.errors.form);
}

{
  const r = buildPercentageDifferenceResult({ a: 10, b: 50, precision: 2 });
  assert.ok(r);
  assert.equal(r!.formattedPrimary, '133.33');
}

assert.equal(formatFixed(22.222222, 4), '22.2222');

{
  const example = calculatePercentageDifference(
    WORKED_EXAMPLE.inputs.first,
    WORKED_EXAMPLE.inputs.second,
  );
  assert.ok(example != null);
  assert.ok(
    Math.abs(example! - WORKED_EXAMPLE.outputs.percentageDifference) < 1e-6,
  );
  assert.equal(
    calculateAbsoluteDifference(
      WORKED_EXAMPLE.inputs.first,
      WORKED_EXAMPLE.inputs.second,
    ),
    WORKED_EXAMPLE.outputs.absoluteDifference,
  );
  assert.equal(
    calculateAverageMagnitude(
      WORKED_EXAMPLE.inputs.first,
      WORKED_EXAMPLE.inputs.second,
    ),
    WORKED_EXAMPLE.outputs.averageMagnitude,
  );
  const built = buildPercentageDifferenceResult({
    a: WORKED_EXAMPLE.inputs.first,
    b: WORKED_EXAMPLE.inputs.second,
    precision: 2,
  });
  assert.ok(built);
  assert.equal(built!.formattedPrimary, WORKED_EXAMPLE.outputs.formattedPrimary);
}

console.log('percentage-difference calculation.test.ts: all assertions passed');
