/**
 * Percentage Increase Calculator fixtures.
 * Run: npx tsx src/tools/calculators/percentage-increase/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildPercentageIncreaseResult,
  calculateFinalValueAfterIncrease,
  calculateOriginalValueBeforeIncrease,
  calculatePercentageChange,
  calculatePercentageDecrease,
  calculatePercentageIncrease,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluatePercentageIncrease } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(calculatePercentageIncrease(100, 150), 50);
assert.equal(calculatePercentageIncrease(100, 120), 20);
assert.equal(calculatePercentageIncrease(200, 250), 25);
assert.equal(calculatePercentageIncrease(500, 600), 20);
assert.equal(calculatePercentageIncrease(750, 900), 20);
assert.equal(calculatePercentageIncrease(1000, 1250), 25);
assert.equal(calculatePercentageIncrease(50, 75), 50);
assert.equal(calculatePercentageIncrease(100, 100), 0);
assert.equal(calculatePercentageIncrease(0, 50), null);

assert.equal(calculatePercentageDecrease(200, 150), 25);
assert.equal(calculatePercentageDecrease(100, 80), 20);
assert.equal(calculatePercentageDecrease(500, 400), 20);

assert.equal(calculateFinalValueAfterIncrease(100, 25), 125);
assert.equal(calculateFinalValueAfterIncrease(200, 50), 300);
assert.equal(calculateOriginalValueBeforeIncrease(150, 50), 100);
assert.equal(calculateOriginalValueBeforeIncrease(120, 20), 100);
assert.equal(calculateFinalValueAfterIncrease(100, -100), null);

assert.equal(calculatePercentageChange(100, 80), -20);

{
  const e = evaluatePercentageIncrease(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedPrimary, '50.00');
  assert.equal(e.result!.status, 'increase');
}

// Final < initial → decrease status
{
  const r = buildPercentageIncreaseResult({
    mode: 'increase',
    a: 100,
    b: 80,
    precision: 2,
  });
  assert.ok(r);
  assert.equal(r!.status, 'decrease');
  assert.equal(r!.formattedPrimary, '20.00');
}

// Zero initial rejected
{
  const input = createDefaultInput();
  input.fields.increase = { a: '0', b: '10' };
  const e = evaluatePercentageIncrease(input);
  assert.equal(e.result, null);
  assert.ok(e.errors.a);
}

{
  const example = calculatePercentageIncrease(
    WORKED_EXAMPLE.inputs.initial,
    WORKED_EXAMPLE.inputs.final,
  );
  assert.equal(example, WORKED_EXAMPLE.outputs.percentageIncrease);
  const built = buildPercentageIncreaseResult({
    mode: 'increase',
    a: WORKED_EXAMPLE.inputs.initial,
    b: WORKED_EXAMPLE.inputs.final,
    precision: 2,
  });
  assert.ok(built);
  assert.equal(built!.absoluteIncrease, WORKED_EXAMPLE.outputs.absoluteIncrease);
  assert.equal(built!.formattedPrimary, WORKED_EXAMPLE.outputs.formattedPrimary);
}

console.log('percentage-increase calculation.test.ts: all assertions passed');
