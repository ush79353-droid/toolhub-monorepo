/**
 * Percentage Calculator fixtures.
 * Run: npx tsx src/tools/calculators/percentage/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildPercentageResult,
  calculateDiscountedPrice,
  calculateOriginalPrice,
  calculateOriginalValue,
  calculatePercentageChange,
  calculatePercentageDecrease,
  calculatePercentageDifference,
  calculatePercentageIncrease,
  calculatePercentageOfNumber,
  calculatePercentagePoints,
  calculatePercentageProportion,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluatePercentage } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(a: number | null, b: number, tol = 1e-9) {
  assert.ok(a != null);
  assert.ok(Math.abs(a! - b) < tol, `${a} ≉ ${b}`);
}

// % of number
assert.equal(calculatePercentageOfNumber(25, 200), 50);
assert.equal(calculatePercentageOfNumber(10, 500), 50);
assert.equal(calculatePercentageOfNumber(50, 100), 50);
assert.equal(calculatePercentageOfNumber(125, 80), 100);

// proportion
assert.equal(calculatePercentageProportion(25, 200), 12.5);
assert.equal(calculatePercentageProportion(50, 200), 25);
assert.equal(calculatePercentageProportion(75, 100), 75);
assert.equal(calculatePercentageProportion(1, 0), null);

// reverse
assert.equal(calculateOriginalValue(50, 25), 200);
assert.equal(calculateOriginalValue(80, 40), 200);
assert.equal(calculateOriginalValue(30, 15), 200);

// increase / decrease / change
assert.equal(calculatePercentageIncrease(100, 125), 25);
assert.equal(calculatePercentageIncrease(200, 250), 25);
assert.equal(calculatePercentageIncrease(80, 100), 25);
assert.equal(calculatePercentageDecrease(200, 150), 25);
assert.equal(calculatePercentageDecrease(100, 75), 25);
assert.equal(calculatePercentageDecrease(500, 400), 20);
assert.equal(calculatePercentageChange(100, 150), 50);
assert.equal(calculatePercentageChange(100, 75), -25);
assert.equal(calculatePercentageChange(200, 200), 0);
assert.equal(calculatePercentageChange(0, 10), null);

// difference
approx(calculatePercentageDifference(100, 150), 40);
approx(calculatePercentageDifference(80, 100), 22.222222222, 0.01);
assert.equal(calculatePercentageDifference(100, 100), 0);
assert.equal(calculatePercentageDifference(0, 0), 0);

// points
assert.equal(calculatePercentagePoints(20, 25), 5);

// discount
assert.equal(calculateDiscountedPrice(100, 20), 80);
assert.equal(calculateDiscountedPrice(200, 25), 150);
assert.equal(calculateOriginalPrice(80, 20), 100);
assert.equal(calculateDiscountedPrice(100, 100), null);

// build + evaluate default (25% of 200)
{
  const r = buildPercentageResult({
    mode: 'of',
    a: 25,
    b: 200,
    precision: 2,
  });
  assert.ok(r);
  assert.equal(r!.formattedPrimary, '50.00');
}
{
  const e = evaluatePercentage(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedPrimary, '50.00');
}

// difference mode 100 vs 150
{
  const e = evaluatePercentage({
    ...createDefaultInput(),
    openMode: 'difference',
  });
  assert.ok(e.result);
  assert.equal(e.result!.formattedPrimary, '40.00');
}

// zero start rejected for change
{
  const input = createDefaultInput();
  input.openMode = 'change';
  input.fields.change = { a: '0', b: '10' };
  const e = evaluatePercentage(input);
  assert.equal(e.result, null);
  assert.ok(e.errors.a);
}

{
  const example = calculatePercentageOfNumber(
    WORKED_EXAMPLE.inputs.percent,
    WORKED_EXAMPLE.inputs.number,
  );
  assert.equal(example, WORKED_EXAMPLE.outputs.value);
  const built = buildPercentageResult({
    mode: 'of',
    a: WORKED_EXAMPLE.inputs.percent,
    b: WORKED_EXAMPLE.inputs.number,
    precision: 2,
  });
  assert.ok(built);
  assert.equal(built!.formattedPrimary, WORKED_EXAMPLE.outputs.formattedPrimary);
}

console.log('percentage calculation.test.ts: all assertions passed');
