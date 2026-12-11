/**
 * Average Percentage Calculator fixtures.
 * Run: npx tsx src/tools/calculators/average-percentage/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildAveragePercentageResult,
  calculateAveragePercentage,
  calculatePercentageChange,
  calculatePercentagePointDifference,
  calculateWeightedAveragePercentage,
  formatPercent,
} from './calculation';
import { createDefaultInput, createRow } from './types';
import {
  addPercentageRow,
  evaluateAveragePercentage,
  removePercentageRow,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Simple average: 80, 90, 70 → 80
{
  const avg = calculateAveragePercentage([80, 90, 70]);
  assert.equal(avg, 80);
  const r = buildAveragePercentageResult({
    mode: 'simple',
    percentages: [80, 90, 70],
    precision: 2,
  });
  assert.ok(r);
  assert.equal(r!.formattedAverage, '80.00');
  assert.equal(r!.count, 3);
  assert.equal(r!.sum, 240);
}

// Simple: 50, 60 → 55
assert.equal(calculateAveragePercentage([50, 60]), 55);

// Simple: 85, 90, 75, 80 → 82.5
assert.equal(calculateAveragePercentage([85, 90, 75, 80]), 82.5);

// Simple: 100, 100 → 100; 0, 0 → 0
assert.equal(calculateAveragePercentage([100, 100]), 100);
assert.equal(calculateAveragePercentage([0, 0]), 0);

// Weighted: 80×20, 90×30, 70×50 → 78 (brief OCR/example “77” is wrong)
{
  const avg = calculateWeightedAveragePercentage(
    [80, 90, 70],
    [20, 30, 50],
  );
  assert.equal(avg, 78);
  const r = buildAveragePercentageResult({
    mode: 'weighted',
    percentages: [80, 90, 70],
    weights: [20, 30, 50],
    precision: 2,
  });
  assert.ok(r);
  assert.equal(r!.formattedAverage, '78.00');
  assert.equal(r!.weightedSum, 7800);
  assert.equal(r!.totalWeight, 100);
}

// Equal weights match simple average
{
  const simple = calculateAveragePercentage([80, 90, 70]);
  const weighted = calculateWeightedAveragePercentage(
    [80, 90, 70],
    [1, 1, 1],
  );
  assert.equal(simple, weighted);
}

// Zero total weight → null
assert.equal(
  calculateWeightedAveragePercentage([80, 90], [0, 0]),
  null,
);

// Percentage points vs change
assert.equal(calculatePercentagePointDifference(40, 50), 10);
assert.equal(calculatePercentageChange(40, 50), 25);

// Precision formatting
assert.equal(formatPercent(82.5, 0), '83');
assert.equal(formatPercent(82.5, 1), '82.5');
assert.equal(formatPercent(82.5, 2), '82.50');

// Validation: default demo evaluates
{
  const e = evaluateAveragePercentage(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedAverage, '80.00');
  assert.equal(Object.keys(e.errors).length, 0);
}

// Validation: negative rejected
{
  const input = createDefaultInput();
  input.rows[0] = createRow('row-1', '-5', '20');
  const e = evaluateAveragePercentage(input);
  assert.equal(e.result, null);
  assert.ok(e.errors.rows?.['row-1']?.percentage);
}

// Validation: >100 rejected unless allowOver100
{
  const input = createDefaultInput();
  input.rows[0] = createRow('row-1', '150', '20');
  let e = evaluateAveragePercentage(input);
  assert.equal(e.result, null);
  input.allowOver100 = true;
  e = evaluateAveragePercentage(input);
  assert.ok(e.result);
}

// Validation: weighted zero total weight
{
  const input = createDefaultInput();
  input.mode = 'weighted';
  input.rows = [
    createRow('a', '80', '0'),
    createRow('b', '90', '0'),
  ];
  const e = evaluateAveragePercentage(input);
  assert.equal(e.result, null);
  assert.ok(e.errors.form);
}

// Add / remove rows
{
  let input = createDefaultInput();
  assert.equal(input.rows.length, 3);
  input = addPercentageRow(input);
  assert.equal(input.rows.length, 4);
  input = removePercentageRow(input, input.rows[3]!.id);
  assert.equal(input.rows.length, 3);
  // Cannot go below 2
  input = removePercentageRow(input, input.rows[0]!.id);
  input = removePercentageRow(input, input.rows[0]!.id);
  assert.equal(input.rows.length, 2);
  const before = input.rows.length;
  input = removePercentageRow(input, input.rows[0]!.id);
  assert.equal(input.rows.length, before);
}

// Weighted mode evaluation with defaults
{
  const input = createDefaultInput();
  input.mode = 'weighted';
  const e = evaluateAveragePercentage(input);
  assert.ok(e.result);
  assert.equal(e.result!.formattedAverage, '78.00');
}

{
  const example = buildAveragePercentageResult({
    mode: WORKED_EXAMPLE.inputs.mode,
    percentages: WORKED_EXAMPLE.inputs.percentages,
    precision: WORKED_EXAMPLE.inputs.precision,
  });
  assert.ok(example);
  assert.equal(example!.average, WORKED_EXAMPLE.outputs.average);
  assert.equal(example!.formattedAverage, WORKED_EXAMPLE.outputs.formattedAverage);
  assert.equal(example!.count, WORKED_EXAMPLE.outputs.count);
  assert.equal(example!.sum, WORKED_EXAMPLE.outputs.sum);
  assert.equal(example!.formattedSum, WORKED_EXAMPLE.outputs.formattedSum);
}

console.log('average-percentage calculation.test.ts: all assertions passed');
