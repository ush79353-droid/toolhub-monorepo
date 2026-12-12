/**
 * Independent fixtures for 3D Render Calculator.
 * Run: npx tsx src/tools/calculators/three-d-render/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateElectricityCost,
  calculateMaxTimePerFrameSeconds,
  calculateRequiredMachines,
  calculateTotalRenderSeconds,
  calculateWorkloadSeconds,
  convertTimeValue,
  distributeFrames,
  formatHumanDuration,
  secondsToUnit,
  timeToSeconds,
} from './calculation';
import { createDefaultInput, toDatetimeLocalValue } from './types';
import { evaluateThreeDRender, validateThreeDRenderInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-9) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

// TEST 1 — basic render time
{
  const sec = timeToSeconds(10, 'minutes');
  approx(calculateTotalRenderSeconds(sec, 100, 1), 60_000);
  approx(secondsToUnit(60_000, 'minutes'), 1_000);
}

// TEST 2 — multiple machines
{
  const sec = timeToSeconds(10, 'minutes');
  approx(calculateTotalRenderSeconds(sec, 600, 5), 72_000);
  approx(secondsToUnit(72_000, 'minutes'), 1_200);
  approx(secondsToUnit(72_000, 'hours'), 20);
}

// TEST 3 — machine requirements
{
  const sec = timeToSeconds(12, 'minutes');
  const available = timeToSeconds(600, 'minutes');
  assert.equal(calculateRequiredMachines(sec, 1_000, available), 20);
}

// TEST 4 — rounding up
{
  const sec = timeToSeconds(10, 'minutes');
  const available = timeToSeconds(300, 'minutes');
  // workload 1000 min / 300 = 3.333 → 4
  assert.equal(calculateRequiredMachines(sec, 100, available), 4);
}

// TEST 5 — time conversion
{
  approx(convertTimeValue(60, 'seconds', 'minutes'), 1);
  approx(convertTimeValue(60, 'minutes', 'hours'), 1);
  approx(convertTimeValue(24, 'hours', 'days'), 1);
  approx(timeToSeconds(1, 'days'), 86_400);
}

// TEST 6 — maximum frame time
{
  const available = timeToSeconds(600, 'minutes');
  const maxSec = calculateMaxTimePerFrameSeconds(available, 5, 500);
  approx(secondsToUnit(maxSec, 'minutes'), 6);
}

// TEST 7 — frame distribution
{
  const dist = distributeFrames(1_003, 10, timeToSeconds(1, 'minutes'));
  assert.equal(dist.machinesWithExtra, 3);
  assert.equal(dist.framesHigh, 101);
  assert.equal(dist.machinesBase, 7);
  assert.equal(dist.framesBase, 100);
  assert.equal(dist.maxFramesPerMachine, 101);
  approx(dist.completionSeconds, 101 * 60);
}

// TEST 8 — deadline validation
{
  const input = createDefaultInput();
  const start = new Date('2030-01-01T10:00:00');
  const finish = new Date('2030-01-01T09:00:00');
  input.mode = 'machines-needed';
  input.startTime = toDatetimeLocalValue(start);
  input.finishTime = toDatetimeLocalValue(finish);
  const errors = validateThreeDRenderInput(input);
  assert.ok(errors.finishTime);
  const ev = evaluateThreeDRender(input);
  assert.equal(ev.result, null);
}

// TEST 9 — electricity cost
{
  const el = calculateElectricityCost({
    powerWatts: 500,
    machines: 4,
    operatingSeconds: 10 * 3_600,
    pricePerKwh: 0.2,
    utilizationPercent: 100,
  });
  approx(el.combinedPowerKw, 2);
  approx(el.energyKwh, 20);
  approx(el.estimatedCost, 4);
}

// TEST 10 — invalid inputs
{
  const blank = createDefaultInput();
  blank.frames = '0';
  assert.ok(validateThreeDRenderInput(blank).frames);

  blank.frames = '100';
  blank.timePerFrame = '-5';
  assert.ok(validateThreeDRenderInput(blank).timePerFrame);

  blank.timePerFrame = '10';
  blank.machines = '0';
  assert.ok(validateThreeDRenderInput(blank).machines);

  blank.machines = '5';
  blank.powerWatts = '-1';
  blank.electricityPrice = '0.2';
  assert.ok(validateThreeDRenderInput(blank).powerWatts);

  blank.powerWatts = '500';
  blank.startTime = 'not-a-date';
  blank.mode = 'machines-needed';
  assert.ok(validateThreeDRenderInput(blank).startTime);

  assert.ok(Number.isNaN(calculateTotalRenderSeconds(60, 100, 0)));
  assert.ok(Number.isNaN(calculateRequiredMachines(60, 100, 0)));
}

// Integration — default total-time 10 min × 600 / 5 = 20 h
{
  const input = createDefaultInput();
  input.startTime = toDatetimeLocalValue(new Date('2030-06-01T08:00:00'));
  input.finishTime = toDatetimeLocalValue(new Date('2030-06-02T08:00:00'));
  const { result, errors } = evaluateThreeDRender(input);
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  approx(result!.totalRenderSeconds, 72_000);
  approx(result!.totalRenderDisplay, 20);
  assert.equal(result!.humanDuration, formatHumanDuration(72_000));
  assert.equal(result!.distribution.maxFramesPerMachine, 120);
}

// Workload helper
{
  approx(calculateWorkloadSeconds(600, 1000), 600_000);
}

{
  const timePerFrameSeconds = timeToSeconds(
    WORKED_EXAMPLE.inputs.timePerFrameMinutes,
    'minutes',
  );
  assert.equal(timePerFrameSeconds, WORKED_EXAMPLE.outputs.timePerFrameSeconds);
  const totalRenderSeconds = calculateTotalRenderSeconds(
    timePerFrameSeconds,
    WORKED_EXAMPLE.inputs.frames,
    WORKED_EXAMPLE.inputs.machines,
  );
  assert.equal(totalRenderSeconds, WORKED_EXAMPLE.outputs.totalRenderSeconds);
  assert.equal(
    secondsToUnit(totalRenderSeconds, 'minutes'),
    WORKED_EXAMPLE.outputs.totalRenderMinutes,
  );
  assert.equal(
    formatHumanDuration(totalRenderSeconds),
    WORKED_EXAMPLE.outputs.humanDuration,
  );
}

console.log('three-d-render calculation.test.ts: ok');
