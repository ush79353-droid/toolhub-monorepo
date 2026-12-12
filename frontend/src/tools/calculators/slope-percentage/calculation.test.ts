/**
 * Slope Percentage Calculator fixtures.
 * Run: npx tsx src/tools/calculators/slope-percentage/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateAngleFromSlopePercent,
  calculateRiseFromSlope,
  calculateRunFromSlope,
  calculateSlopeAngleDegrees,
  calculateSlopePercentage,
  calculateSlopePercentageFromAngle,
  formatFixed,
  formatSlopeRatio,
  fromMeters,
  pickSlopePath,
  toMeters,
} from './calculation';
import { createBlankInput, createDefaultInput } from './types';
import { evaluateSlopePercentage } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number | null, expected: number, eps = 0.02) {
  assert.ok(actual != null, `expected ${expected}, got null`);
  assert.ok(
    Math.abs(actual! - expected) < eps,
    `expected ~${expected}, got ${actual}`,
  );
}

// Table fixtures (rise, run → % / angle)
approx(calculateSlopePercentage(5, 20), 25);
approx(calculateSlopeAngleDegrees(5, 20), 14.04);
approx(calculateSlopePercentage(10, 10), 100);
approx(calculateSlopeAngleDegrees(10, 10), 45);
approx(calculateSlopePercentage(20, 10), 200);
approx(calculateSlopeAngleDegrees(20, 10), 63.43);
approx(calculateSlopePercentage(1, 20), 5);
approx(calculateSlopeAngleDegrees(1, 20), 2.86);
approx(calculateSlopePercentage(0, 10), 0);
approx(calculateSlopeAngleDegrees(0, 10), 0);
approx(calculateSlopePercentage(5, 100), 5);
approx(calculateSlopeAngleDegrees(5, 100), 2.86);
approx(calculateSlopePercentage(10, 50), 20);
approx(calculateSlopeAngleDegrees(10, 50), 11.31);

assert.equal(calculateSlopePercentage(5, 0), null);
approx(calculateSlopePercentageFromAngle(45), 100);
approx(calculateSlopePercentageFromAngle(0), 0);
assert.equal(calculateSlopePercentageFromAngle(90), null);
assert.equal(calculateSlopePercentageFromAngle(-90), null);

approx(calculateAngleFromSlopePercent(25), 14.04);
approx(calculateAngleFromSlopePercent(10), 5.71);
approx(calculateAngleFromSlopePercent(50), 26.57);
approx(calculateAngleFromSlopePercent(100), 45);
approx(calculateAngleFromSlopePercent(500), 78.69);

approx(calculateRiseFromSlope(25, 20), 5);
approx(calculateRunFromSlope(5, 25), 20);
approx(calculateRunFromSlope(1, 5), 20);

assert.equal(formatSlopeRatio(5, 20), '1 : 4.00');
assert.equal(formatSlopeRatio(0, 10), '0 : 1');

approx(toMeters(100, 'cm'), 1);
approx(toMeters(1, 'ft'), 0.3048);
approx(fromMeters(1, 'cm'), 100);

assert.equal(
  pickSlopePath({
    hasRise: true,
    hasRun: true,
    hasAngle: false,
    hasPercent: false,
    lastEdited: 'rise',
  }),
  'rise-run',
);
assert.equal(
  pickSlopePath({
    hasRise: false,
    hasRun: false,
    hasAngle: true,
    hasPercent: false,
    lastEdited: 'angle',
  }),
  'angle',
);
assert.equal(
  pickSlopePath({
    hasRise: false,
    hasRun: true,
    hasAngle: false,
    hasPercent: true,
    lastEdited: 'percent',
  }),
  'run-percent',
);

{
  const e = evaluateSlopePercentage(createDefaultInput());
  assert.ok(e.result);
  approx(e.result!.slopePercent, 25);
  approx(e.result!.angleDeg, 14.04);
  assert.equal(e.result!.slopeRatio, '1 : 4.00');
}

{
  const input = createDefaultInput();
  input.rise = '0';
  input.run = '10';
  const e = evaluateSlopePercentage(input);
  assert.ok(e.result);
  approx(e.result!.slopePercent, 0);
  approx(e.result!.angleDeg, 0);
}

{
  const input = createBlankInput();
  input.angle = '45';
  input.lastEdited = 'angle';
  const e = evaluateSlopePercentage(input);
  assert.ok(e.result);
  approx(e.result!.slopePercent, 100);
  approx(e.result!.angleDeg, 45);
}

{
  const input = createBlankInput();
  input.percent = '25';
  input.lastEdited = 'percent';
  const e = evaluateSlopePercentage(input);
  assert.ok(e.result);
  approx(e.result!.angleDeg, 14.04);
  approx(e.result!.slopePercent, 25);
}

{
  const input = createBlankInput();
  input.run = '20';
  input.percent = '25';
  input.lastEdited = 'percent';
  const e = evaluateSlopePercentage(input);
  assert.ok(e.result);
  approx(e.result!.rise, 5);
}

{
  const input = createBlankInput();
  input.rise = '5';
  input.percent = '25';
  input.lastEdited = 'rise';
  const e = evaluateSlopePercentage(input);
  assert.ok(e.result);
  approx(e.result!.run, 20);
}

{
  const input = createDefaultInput();
  input.run = '0';
  const e = evaluateSlopePercentage(input);
  assert.equal(e.result, null);
  assert.ok(e.errors.run);
}

{
  const input = createBlankInput();
  input.angle = '90';
  input.lastEdited = 'angle';
  const e = evaluateSlopePercentage(input);
  assert.equal(e.result, null);
  assert.ok(e.errors.angle);
}

{
  // Mixed units: 500 cm rise, 20 m run → 25%
  const input = createDefaultInput();
  input.rise = '500';
  input.riseUnit = 'cm';
  input.run = '20';
  input.runUnit = 'm';
  const e = evaluateSlopePercentage(input);
  assert.ok(e.result);
  approx(e.result!.slopePercent, 25);
}

{
  // Negative rise (downhill)
  const input = createDefaultInput();
  input.rise = '-5';
  input.run = '20';
  const e = evaluateSlopePercentage(input);
  assert.ok(e.result);
  approx(e.result!.slopePercent, -25);
  approx(e.result!.angleDeg, -14.04);
}

{
  const pct = calculateSlopePercentage(
    WORKED_EXAMPLE.inputs.rise,
    WORKED_EXAMPLE.inputs.run,
  );
  const angle = calculateSlopeAngleDegrees(
    WORKED_EXAMPLE.inputs.rise,
    WORKED_EXAMPLE.inputs.run,
  );
  assert.ok(pct != null && angle != null, 'worked example result');
  assert.equal(pct, WORKED_EXAMPLE.outputs.slopePercent);
  assert.ok(
    Math.abs(angle - WORKED_EXAMPLE.outputs.angleDeg) < 1e-6,
    'worked example angleDeg',
  );
  assert.equal(
    formatSlopeRatio(WORKED_EXAMPLE.inputs.rise, WORKED_EXAMPLE.inputs.run),
    WORKED_EXAMPLE.outputs.slopeRatio,
  );
  assert.equal(
    formatFixed(pct, 2),
    WORKED_EXAMPLE.outputs.formattedPercent,
  );
  assert.equal(
    formatFixed(angle, 2),
    WORKED_EXAMPLE.outputs.formattedAngle,
  );
}

console.log('slope-percentage calculation.test.ts: all assertions passed');
