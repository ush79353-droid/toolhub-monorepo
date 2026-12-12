/**
 * Percentage Point Calculator fixtures.
 * Run: npx tsx src/tools/calculators/percentage-point/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildPercentagePointResult,
  calculateAbsolutePercentagePointDifference,
  calculatePercentageFromValues,
  calculatePercentagePointDifference,
  calculateRelativePercentageChange,
  convertBasisPointsToPercentagePoints,
  convertPercentagePointsToBasisPoints,
  convertPercentagePointsToDecimal,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluatePercentagePoint } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(calculatePercentagePointDifference(20, 25), 5);
assert.equal(calculatePercentagePointDifference(5, 7), 2);
assert.equal(calculatePercentagePointDifference(50, 40), -10);
assert.equal(calculatePercentagePointDifference(30, 30), 0);
assert.equal(calculatePercentagePointDifference(12.5, 17.5), 5);
assert.equal(calculateAbsolutePercentagePointDifference(50, 40), 10);

assert.equal(calculateRelativePercentageChange(20, 25), 25);
assert.equal(calculateRelativePercentageChange(50, 40), -20);
assert.equal(calculateRelativePercentageChange(10, 15), 50);
assert.equal(calculateRelativePercentageChange(30, 30), 0);
assert.equal(calculateRelativePercentageChange(0, 5), null);

assert.equal(convertPercentagePointsToBasisPoints(1), 100);
assert.equal(convertPercentagePointsToBasisPoints(2.5), 250);
assert.equal(convertBasisPointsToPercentagePoints(100), 1);
assert.equal(convertBasisPointsToPercentagePoints(250), 2.5);
assert.equal(convertBasisPointsToPercentagePoints(50), 0.5);
assert.equal(convertPercentagePointsToDecimal(150), 1.5);

assert.equal(calculatePercentageFromValues(5, 100), 5);
assert.equal(calculatePercentageFromValues(10, 200), 5);
assert.equal(calculatePercentageFromValues(25, 100), 25);
assert.equal(calculatePercentageFromValues(5, 0), null);

{
  const e = evaluatePercentagePoint(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedPrimary, '+5.00');
  assert.equal(e.result!.status, 'increase');
  assert.equal(e.result!.formattedRelative, '+25.00');
}

{
  const input = createDefaultInput();
  input.openMode = 'numeric';
  const e = evaluatePercentagePoint(input);
  assert.ok(e.result);
  assert.equal(e.result!.primary, 2);
  assert.equal(e.result!.status, 'increase');
}

{
  const input = createDefaultInput();
  input.openMode = 'convert';
  input.convert = { amount: '150', from: 'bps' };
  const e = evaluatePercentagePoint(input);
  assert.ok(e.result);
  assert.equal(e.result!.primary, 1.5);
}

{
  const input = createDefaultInput();
  input.points = { p1: '0', p2: '5' };
  const e = evaluatePercentagePoint(input);
  assert.ok(e.result);
  assert.equal(e.result!.primary, 5);
  assert.equal(e.result!.relativeChange, null);
}

{
  const example = buildPercentagePointResult({
    mode: WORKED_EXAMPLE.inputs.mode,
    precision: WORKED_EXAMPLE.inputs.precision,
    p1: WORKED_EXAMPLE.inputs.p1,
    p2: WORKED_EXAMPLE.inputs.p2,
  });
  assert.ok(example);
  assert.equal(example.primary, WORKED_EXAMPLE.outputs.primary);
  assert.equal(example.formattedPrimary, WORKED_EXAMPLE.outputs.formattedPrimary);
  assert.equal(example.relativeChange, WORKED_EXAMPLE.outputs.relativeChange);
  assert.equal(example.formattedRelative, WORKED_EXAMPLE.outputs.formattedRelative);
  assert.equal(example.basisPoints, WORKED_EXAMPLE.outputs.basisPoints);
}

console.log('percentage-point calculation.test.ts: all assertions passed');
