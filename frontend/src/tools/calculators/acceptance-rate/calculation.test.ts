/**
 * Self-check for acceptance-rate formulas.
 * Run: npx tsx --test src/tools/calculators/acceptance-rate/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateAcceptanceRate,
  calculateAccepted,
  calculateRejected,
  calculateTotal,
  percentagePointChange,
  rejectionRateFromAcceptance,
  relativePercentChange,
  scenarioNewRate,
  simplifyRatio,
} from './calculation';
import { validateAcceptanceRateInputs } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Test 1
assert.equal(calculateAcceptanceRate(10000, 1500), 15);

// Test 2
assert.equal(calculateAccepted(2000, 25), 500);

// Test 3
assert.equal(calculateTotal(400, 20), 2000);

// Test 4
assert.equal(calculateRejected(10000, 1500), 8500);

// Test 5
assert.equal(rejectionRateFromAcceptance(15), 85);

// Test 6
assert.equal(simplifyRatio(2000, 8000), '1:4');

// Test 7
assert.equal(calculateAcceptanceRate(2000, 0), 0);

// Test 8
assert.equal(calculateAcceptanceRate(2000, 2000), 100);

// Test 9
{
  const input = createEmptyInput();
  input.total = '500';
  input.accepted = '600';
  const { ok, errors } = validateAcceptanceRateInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.accepted || errors.form);
}

// Test 10
{
  const input = createEmptyInput();
  input.total = '0';
  input.accepted = '0';
  const { ok, errors } = validateAcceptanceRateInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.form);
}

// Test 11
assert.equal(percentagePointChange(15, 20), -5);

// Test 12
assert.equal(relativePercentChange(15, 20), -25);

// Test 13
{
  const s = scenarioNewRate(1000, 200, 500, 50);
  assert.equal(s.newTotal, 1500);
  assert.equal(s.newAccepted, 250);
  assert.ok(Math.abs(s.newRate - (250 / 1500) * 100) < 1e-9);
}

// Test 14
{
  const input = createEmptyInput();
  input.solveTarget = 'accepted';
  input.total = '1000';
  input.rate = '120';
  const { ok, errors } = validateAcceptanceRateInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.rate);
}

{
  const rate = calculateAcceptanceRate(
    WORKED_EXAMPLE.inputs.total,
    WORKED_EXAMPLE.inputs.accepted,
  );
  assert.equal(rate, WORKED_EXAMPLE.outputs.acceptanceRatePercent);
}

console.log('acceptance-rate calculation.test.ts: ok');
