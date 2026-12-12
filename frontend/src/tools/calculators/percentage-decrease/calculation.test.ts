/**
 * Percentage Decrease Calculator fixtures.
 * Run: npx tsx src/tools/calculators/percentage-decrease/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildPercentageDecreaseResult,
  calculateAbsoluteDecrease,
  calculateFinalValueAfterDecrease,
  calculateOriginalValueBeforeDecrease,
  calculatePercentageDecrease,
  calculateRemainingPercentage,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluatePercentageDecrease } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(calculatePercentageDecrease(100, 90), 10);
assert.equal(calculatePercentageDecrease(100, 80), 20);
assert.equal(calculatePercentageDecrease(100, 75), 25);
assert.equal(calculatePercentageDecrease(200, 150), 25);
assert.equal(calculatePercentageDecrease(500, 400), 20);
assert.equal(calculatePercentageDecrease(750, 600), 20);
assert.equal(calculatePercentageDecrease(100, 50), 50);
assert.equal(calculatePercentageDecrease(100, 0), 100);
assert.equal(calculatePercentageDecrease(100, 100), 0);
assert.equal(calculatePercentageDecrease(0, 10), null);
assert.equal(calculatePercentageDecrease(100, 120), null); // increase

assert.equal(calculateAbsoluteDecrease(100, 80), 20);
assert.equal(calculateAbsoluteDecrease(500, 400), 100);
assert.equal(calculateAbsoluteDecrease(750, 600), 150);

assert.equal(calculateRemainingPercentage(20), 80);
assert.equal(calculateRemainingPercentage(50), 50);
assert.equal(calculateRemainingPercentage(75), 25);

assert.equal(calculateOriginalValueBeforeDecrease(80, 20), 100);
assert.equal(calculateOriginalValueBeforeDecrease(150, 25), 200);
assert.equal(calculateOriginalValueBeforeDecrease(400, 20), 500);
assert.equal(calculateFinalValueAfterDecrease(100, 20), 80);
assert.equal(calculateFinalValueAfterDecrease(200, 25), 150);
assert.equal(calculateFinalValueAfterDecrease(100, 100), null);

{
  const e = evaluatePercentageDecrease(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedPrimary, '20.00');
  assert.equal(e.result!.status, 'decrease');
  assert.equal(e.result!.formattedRemaining, '80.00');
}

// Final > initial → increase status
{
  const r = buildPercentageDecreaseResult({
    mode: 'decrease',
    a: 100,
    b: 150,
    precision: 2,
  });
  assert.ok(r);
  assert.equal(r!.status, 'increase');
  assert.equal(r!.formattedPrimary, '50.00');
}

// Zero initial rejected
{
  const input = createDefaultInput();
  input.fields.decrease = { a: '0', b: '10' };
  const e = evaluatePercentageDecrease(input);
  assert.equal(e.result, null);
  assert.ok(e.errors.a);
}

{
  const example = calculatePercentageDecrease(
    WORKED_EXAMPLE.inputs.initial,
    WORKED_EXAMPLE.inputs.final,
  );
  assert.equal(example, WORKED_EXAMPLE.outputs.percentageDecrease);
  assert.equal(
    calculateAbsoluteDecrease(
      WORKED_EXAMPLE.inputs.initial,
      WORKED_EXAMPLE.inputs.final,
    ),
    WORKED_EXAMPLE.outputs.absoluteDecrease,
  );
  assert.equal(
    calculateRemainingPercentage(example!),
    WORKED_EXAMPLE.outputs.remainingPercentage,
  );
  const built = buildPercentageDecreaseResult({
    mode: 'decrease',
    a: WORKED_EXAMPLE.inputs.initial,
    b: WORKED_EXAMPLE.inputs.final,
    precision: 2,
  });
  assert.ok(built);
  assert.equal(built!.formattedPrimary, WORKED_EXAMPLE.outputs.formattedPrimary);
}

console.log('percentage-decrease calculation.test.ts: all assertions passed');
