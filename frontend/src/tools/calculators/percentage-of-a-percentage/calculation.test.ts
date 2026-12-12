/**
 * Percentage of a Percentage Calculator fixtures.
 * Run: npx tsx src/tools/calculators/percentage-of-a-percentage/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildPercentageOfPercentageResult,
  calculatePercentageOfPercentage,
  calculatePercentageOfValue,
  calculateSuccessiveDecreases,
  calculateSuccessiveIncreases,
  calculateSuccessivePercentageChanges,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluatePercentageOfPercentage } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(calculatePercentageOfPercentage(40, 90), 36);
assert.equal(calculatePercentageOfPercentage(30, 80), 24);
assert.equal(calculatePercentageOfPercentage(50, 50), 25);
assert.equal(calculatePercentageOfPercentage(20, 50), 10);
assert.equal(calculatePercentageOfPercentage(25, 80), 20);
assert.equal(calculatePercentageOfPercentage(90, 90), 81);
assert.equal(calculatePercentageOfPercentage(10, 10), 1);
assert.equal(calculatePercentageOfPercentage(60, 75), 45);

assert.equal(calculatePercentageOfValue(25, 200), 50);
assert.equal(calculatePercentageOfValue(20, 500), 100);
assert.equal(calculatePercentageOfValue(80, 125), 100);
assert.equal(calculatePercentageOfValue(8.75, 160), 14);

assert.equal(calculateSuccessiveIncreases(100, 10, 20), 132);
assert.equal(calculateSuccessiveIncreases(200, 10, 10), 242);
assert.equal(calculateSuccessiveDecreases(100, 10, 20), 72);

{
  const r = calculateSuccessivePercentageChanges(
    100,
    10,
    'increase',
    20,
    'decrease',
  );
  assert.ok(r);
  assert.equal(r!.final, 88);
  assert.equal(r!.intermediate, 110);
}

{
  const e = evaluatePercentageOfPercentage(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedPrimary, '36.00');
  assert.equal(e.result!.primarySuffix, '%');
}

{
  const input = createDefaultInput();
  input.openMode = 'of-value';
  const e = evaluatePercentageOfPercentage(input);
  assert.ok(e.result);
  assert.equal(e.result!.formattedPrimary, '50.00');
}

{
  const input = createDefaultInput();
  input.openMode = 'successive';
  const e = evaluatePercentageOfPercentage(input);
  assert.ok(e.result);
  assert.equal(e.result!.formattedPrimary, '132.00');
}

{
  const example = calculatePercentageOfPercentage(
    WORKED_EXAMPLE.inputs.p1,
    WORKED_EXAMPLE.inputs.p2,
  );
  assert.equal(example, WORKED_EXAMPLE.outputs.result);
  const built = buildPercentageOfPercentageResult({
    mode: 'of-percentage',
    p1: WORKED_EXAMPLE.inputs.p1,
    p2: WORKED_EXAMPLE.inputs.p2,
    precision: 2,
  });
  assert.ok(built);
  assert.equal(built!.formattedPrimary, WORKED_EXAMPLE.outputs.formattedPrimary);
}

console.log(
  'percentage-of-a-percentage calculation.test.ts: all assertions passed',
);
