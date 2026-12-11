/**
 * Percent to Goal Calculator fixtures.
 * Run: npx tsx src/tools/calculators/percent-to-goal/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildPercentToGoalResult,
  calculatePercentToGoal,
  calculateRemainingAmount,
  calculateRemainingPercentage,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluatePercentToGoal } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number | null, expected: number, eps = 1e-2) {
  assert.ok(actual != null, `expected ${expected}, got null`);
  assert.ok(
    Math.abs(actual! - expected) < eps,
    `expected ~${expected}, got ${actual}`,
  );
}

approx(calculatePercentToGoal(8500, 15500), 54.84);
approx(calculatePercentToGoal(15, 26), 57.69);
approx(calculatePercentToGoal(20, 400), 5);
approx(calculatePercentToGoal(440, 1000), 44);
approx(calculatePercentToGoal(50, 100), 50);
approx(calculatePercentToGoal(75, 100), 75);
approx(calculatePercentToGoal(100, 100), 100);
approx(calculatePercentToGoal(150, 100), 150);
approx(calculatePercentToGoal(0, 100), 0);
approx(calculatePercentToGoal(25, 50), 50);
assert.equal(calculatePercentToGoal(10, 0), null);

assert.equal(calculateRemainingAmount(8500, 15500), 7000);
approx(calculateRemainingPercentage(54.8387), 45.1613);

{
  const e = evaluatePercentToGoal(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedPrimary, '54.84');
  assert.equal(e.result!.status, 'in-progress');
  assert.ok(e.result!.barPercent < 100);
}

{
  const input = createDefaultInput();
  input.progress = '150';
  input.goal = '100';
  const e = evaluatePercentToGoal(input);
  assert.ok(e.result);
  assert.equal(e.result!.status, 'exceeded');
  assert.equal(e.result!.barPercent, 100);
}

{
  const input = createDefaultInput();
  input.goal = '0';
  const e = evaluatePercentToGoal(input);
  assert.equal(e.result, null);
  assert.ok(e.errors.goal);
}

{
  const input = createDefaultInput();
  input.progress = '-1';
  const e = evaluatePercentToGoal(input);
  assert.equal(e.result, null);
  assert.ok(e.errors.progress);
}

{
  const example = calculatePercentToGoal(
    WORKED_EXAMPLE.inputs.progress,
    WORKED_EXAMPLE.inputs.goal,
  );
  assert.ok(example != null);
  assert.ok(
    Math.abs(example! - WORKED_EXAMPLE.outputs.percentToGoal) < 1e-6,
  );
  assert.equal(
    calculateRemainingAmount(
      WORKED_EXAMPLE.inputs.progress,
      WORKED_EXAMPLE.inputs.goal,
    ),
    WORKED_EXAMPLE.outputs.remainingAmount,
  );
  assert.ok(
    Math.abs(
      calculateRemainingPercentage(example!)! -
        WORKED_EXAMPLE.outputs.remainingPercentage,
    ) < 1e-6,
  );
  const built = buildPercentToGoalResult({
    progress: WORKED_EXAMPLE.inputs.progress,
    goal: WORKED_EXAMPLE.inputs.goal,
    precision: 2,
  });
  assert.ok(built);
  assert.equal(built!.formattedPrimary, WORKED_EXAMPLE.outputs.formattedPrimary);
}

console.log('percent-to-goal calculation.test.ts: all assertions passed');
