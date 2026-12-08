import assert from 'node:assert/strict';
import {
  calculateBasicStair,
  calculateComprehensiveStair,
  calculateRiserCountFromFixedRise,
  calculateStairAngleDegrees,
  calculateStringerLength,
  convertLengthToMillimeters,
  convertMillimetersToSelectedUnit,
} from './calculation';
import { evaluateStair } from './validation';
import { createBlankInput, createDefaultInput } from './types';

function nearly(a: number, b: number, eps = 1e-6) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

// TEST 1 — basic geometry with known riser count via total run path in comprehensive
{
  const r = calculateComprehensiveStair({
    runMode: 'total-run',
    totalRunMm: 4200,
    totalRiseMm: 3500,
    riseMode: 'fixed-steps',
    fixedSteps: 18,
    treadMode: 'no-tread',
    headroomMode: 'none',
    mountMode: 'standard',
    displayUnit: 'cm',
  });
  nearly(r.individualRiseMm, 3500 / 18);
  assert.equal(r.riserCount, 18);
  assert.equal(r.treadCount, 17);
  nearly(r.individualRunMm, 4200 / 17);
  nearly(r.stringerLengthMm, Math.sqrt(3500 ** 2 + 4200 ** 2));
  nearly(r.angleDegrees, (Math.atan(3500 / 4200) * 180) / Math.PI, 1e-4);
}

// TEST 2 — fixed riser height
{
  assert.equal(calculateRiserCountFromFixedRise(3500, 200), 18);
  const r = calculateComprehensiveStair({
    runMode: 'one-run',
    oneRunMm: 250,
    totalRiseMm: 3500,
    riseMode: 'fixed-rise',
    targetRiseMm: 200,
    treadMode: 'no-tread',
    headroomMode: 'none',
    mountMode: 'standard',
    displayUnit: 'cm',
  });
  assert.equal(r.riserCount, 18);
  nearly(r.individualRiseMm, 3500 / 18);
}

// TEST 3 — fixed number of steps
{
  const r = calculateComprehensiveStair({
    runMode: 'one-run',
    oneRunMm: 250,
    totalRiseMm: 3500,
    riseMode: 'fixed-steps',
    fixedSteps: 14,
    treadMode: 'no-tread',
    headroomMode: 'none',
    mountMode: 'flush',
    displayUnit: 'cm',
  });
  nearly(r.individualRiseMm, 250);
  assert.equal(r.mountMode, 'flush');
}

// TEST 4 — unit conversion equivalence
{
  const mm = convertLengthToMillimeters(1, 'm');
  nearly(mm, 1000);
  nearly(convertMillimetersToSelectedUnit(25.4, 'in'), 1);
  nearly(convertLengthToMillimeters(1, 'ft'), 304.8);
}

// TEST 5 — stair angle 3-4-5
{
  nearly(calculateStairAngleDegrees(3000, 4000), 36.8698976458, 1e-6);
}

// TEST 6 — stringer 3-4-5
{
  nearly(calculateStringerLength(3000, 4000), 5000);
}

// Basic mode
{
  const r = calculateBasicStair({
    runMode: 'one-run',
    oneRunMm: 250,
    totalRiseMm: 3500,
    displayUnit: 'cm',
  });
  assert.ok(r.riserCount >= 2);
  assert.equal(r.treadCount, r.riserCount - 1);
  nearly(r.totalRunMm, 250 * r.treadCount);
}

// Headroom opening requires thickness
{
  const r = calculateComprehensiveStair({
    runMode: 'total-run',
    totalRunMm: 4000,
    totalRiseMm: 3000,
    riseMode: 'fixed-steps',
    fixedSteps: 15,
    treadMode: 'no-tread',
    headroomMode: 'restricted',
    headroomMm: 2000,
    floorThicknessMm: 200,
    mountMode: 'standard',
    displayUnit: 'cm',
  });
  assert.ok(r.estimatedOpeningMm != null && r.estimatedOpeningMm > 0);
}

// Validation
{
  assert.equal(evaluateStair(createBlankInput()).result, null);
  const bad = evaluateStair({
    ...createDefaultInput(),
    totalRise: '0',
  });
  assert.ok(bad.errors.totalRise || bad.errors.form);
  const decimalSteps = evaluateStair({
    ...createDefaultInput(),
    panel: 'comprehensive',
    riseMode: 'fixed-steps',
    fixedSteps: '3.5',
  });
  assert.ok(decimalSteps.errors.fixedSteps);
}

// Default evaluates
{
  const e = evaluateStair(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.panel, 'basic');
}

console.log('stair calculation.test.ts: ok');
