/**
 * Self-check for desk-height estimates and conversions.
 * Run: npx tsx --test src/tools/calculators/desk-height/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  checkDeskFit,
  cmToInches,
  computeDeskHeight,
  deskFromElbow,
  estimateChairSeat,
  estimateElbowFloor,
  feetInchesToCm,
  RATIO_CHAIR,
  RATIO_SIT_ELBOW,
  RATIO_STAND_ELBOW,
  roundCm,
} from './calculation';
import { evaluateDeskHeight, validateDeskHeightInputs } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-6): void {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≉ ${b}`);
}

// Test 1 — cm to inches
nearly(cmToInches(170), 66.9291338583, 1e-4);

// Test 2 — 5'7" → cm
nearly(feetInchesToCm(5, 7), 170.18, 1e-9);

// Test 3 — Sitting 170 cm model
{
  const r = computeDeskHeight({
    statureCm: 170,
    position: 'sitting',
    keyboardThicknessCm: 2,
    seatedElbowCm: null,
    standingElbowCm: null,
    chairSeatCm: null,
    lowerLegCm: null,
    seatedEyeCm: null,
    standingEyeCm: null,
    deskFit: null,
  });
  assert.equal(r.position, 'sitting');
  assert.ok(r.chair);
  nearly(r.chair!.mid, roundCm(170 * RATIO_CHAIR, 1));
  nearly(r.elbowFloor.mid, roundCm(170 * RATIO_SIT_ELBOW, 1));
  nearly(r.desk.mid, roundCm(170 * RATIO_SIT_ELBOW - 2, 1));
  assert.ok(r.monitorTop.mid > 0);
}

// Test 4 — Standing 170 cm
{
  const r = computeDeskHeight({
    statureCm: 170,
    position: 'standing',
    keyboardThicknessCm: 2,
    seatedElbowCm: null,
    standingElbowCm: null,
    chairSeatCm: null,
    lowerLegCm: null,
    seatedEyeCm: null,
    standingEyeCm: null,
    deskFit: null,
  });
  assert.equal(r.position, 'standing');
  assert.equal(r.chair, null);
  nearly(r.elbowFloor.mid, roundCm(170 * RATIO_STAND_ELBOW, 1));
  nearly(r.desk.mid, roundCm(170 * RATIO_STAND_ELBOW - 2, 1));
}

// Test 5 — Measured sitting elbow
nearly(deskFromElbow(68, 2), 66);

// Test 6 — Measured standing elbow
nearly(deskFromElbow(108, 2), 106);

{
  const r = computeDeskHeight({
    statureCm: 170,
    position: 'sitting',
    keyboardThicknessCm: 2,
    seatedElbowCm: 68,
    standingElbowCm: null,
    chairSeatCm: null,
    lowerLegCm: null,
    seatedEyeCm: null,
    standingEyeCm: null,
    deskFit: null,
  });
  nearly(r.desk.mid, 66);
  assert.equal(r.desk.source, 'measured');
}

{
  const r = computeDeskHeight({
    statureCm: 170,
    position: 'standing',
    keyboardThicknessCm: 2,
    seatedElbowCm: null,
    standingElbowCm: 108,
    chairSeatCm: null,
    lowerLegCm: null,
    seatedEyeCm: null,
    standingEyeCm: null,
    deskFit: null,
  });
  nearly(r.desk.mid, 106);
}

// Test 7 — Unit switching physical equivalence
{
  const cm = feetInchesToCm(5, 7);
  nearly(cm, 170.18);
  const back = cmToInches(cm);
  nearly(back, 5 * 12 + 7);
}

// Test 8 — Invalid height
{
  const input = createEmptyInput();
  input.heightCm = '-10';
  const v = validateDeskHeightInputs(input);
  assert.equal(v.ok, false);
  assert.ok(v.errors.height);
}

// Test 9 — Invalid desk range
{
  const input = createEmptyInput();
  input.showDeskFit = true;
  input.deskMinCm = '120';
  input.deskMaxCm = '70';
  const v = validateDeskHeightInputs(input);
  assert.equal(v.ok, false);
  assert.ok(v.errors.deskMinCm);
}

// Test 10 — Adjustable desk fit
{
  const fit = checkDeskFit({
    deskMinCm: 65,
    deskMaxCm: 125,
    deskType: 'sitstand',
    sittingDeskMid: 70,
    standingDeskMid: 105,
  });
  assert.equal(fit.bothReachable, true);
  assert.match(fit.message, /Both selected heights/i);
}

// Test 11 — Reset defaults
{
  const d = createEmptyInput();
  assert.equal(d.unitMode, 'cm');
  assert.equal(d.position, 'sitting');
  assert.equal(d.heightCm, '170');
  assert.equal(d.showAdvanced, false);
}

// Extra: evaluate path
{
  const { result, errors } = evaluateDeskHeight(createEmptyInput());
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  nearly(result!.desk.mid, roundCm(estimateElbowFloor(170, 'sitting') - 2, 1));
  nearly(result!.chair!.mid, roundCm(estimateChairSeat(170), 1));
}

{
  const worked = computeDeskHeight({ ...WORKED_EXAMPLE.inputs });
  assert.ok(worked.chair);
  assert.ok(Math.abs(worked.chair!.mid - WORKED_EXAMPLE.outputs.chairMid) < 1e-6);
  assert.ok(Math.abs(worked.desk.mid - WORKED_EXAMPLE.outputs.deskMid) < 1e-6);
  assert.ok(Math.abs(worked.monitorTop.mid - WORKED_EXAMPLE.outputs.monitorTopMid) < 1e-6);
  assert.ok(Math.abs(worked.elbowFloor.mid - WORKED_EXAMPLE.outputs.elbowFloorMid) < 1e-6);
  assert.ok(Math.abs(worked.eyeFloor.mid - WORKED_EXAMPLE.outputs.eyeFloorMid) < 1e-6);
  assert.equal(worked.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('desk-height calculation.test.ts: ok');
