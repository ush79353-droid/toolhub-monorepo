/**
 * Percent Error Calculator fixtures.
 * Run: npx tsx src/tools/calculators/percent-error/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildPercentErrorResult,
  calculateAbsoluteError,
  calculatePercentError,
  calculateRelativeError,
  calculateSignedError,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluatePercentError } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number | null, expected: number, eps = 1e-4) {
  assert.ok(actual != null, `expected ${expected}, got null`);
  assert.ok(
    Math.abs(actual! - expected) < eps,
    `expected ~${expected}, got ${actual}`,
  );
}

approx(calculatePercentError(100, 95), 5);
approx(calculatePercentError(200, 190), 5);
approx(calculatePercentError(50, 48), 4);
approx(calculatePercentError(343, 329), 4.0816);
approx(calculatePercentError(80, 84), 5);
approx(calculatePercentError(500, 490), 2);
approx(calculatePercentError(25, 24), 4);
assert.equal(calculatePercentError(0, 5), null);
assert.equal(calculatePercentError(100, 100), 0);

assert.equal(calculateAbsoluteError(343, 329), 14);
approx(calculateRelativeError(343, 329), 14 / 343);
assert.equal(calculateSignedError(343, 329), -14);

// Negative true value uses |TV|
approx(calculatePercentError(-100, -95), 5);

{
  const e = evaluatePercentError(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedPrimary, '4.08');
}

{
  const input = createDefaultInput();
  input.trueValue = '0';
  input.observedValue = '10';
  const e = evaluatePercentError(input);
  assert.equal(e.result, null);
  assert.ok(e.errors.trueValue);
}

{
  const example = buildPercentErrorResult({
    trueValue: WORKED_EXAMPLE.inputs.trueValue,
    observedValue: WORKED_EXAMPLE.inputs.observedValue,
    precision: WORKED_EXAMPLE.inputs.precision,
  });
  assert.ok(example);
  assert.ok(
    Math.abs(example!.percentError - WORKED_EXAMPLE.outputs.percentError) < 1e-6,
  );
  assert.equal(example!.absoluteError, WORKED_EXAMPLE.outputs.absoluteError);
  assert.ok(
    Math.abs(example!.relativeError - WORKED_EXAMPLE.outputs.relativeError) <
      1e-6,
  );
  assert.equal(
    example!.formattedPrimary,
    WORKED_EXAMPLE.outputs.formattedPrimary,
  );
}

console.log('percent-error calculation.test.ts: all assertions passed');
