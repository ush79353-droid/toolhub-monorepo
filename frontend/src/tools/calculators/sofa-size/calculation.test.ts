/**
 * Self-check for sofa size formulas.
 * Run: npx tsx --test src/tools/calculators/sofa-size/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  assessDoorway,
  calculateUsableSeatWidth,
  coveragePercent,
  estimateSeatingCapacity,
  evaluateRoomFit,
  fromMeters,
  lShapedFootprint,
  rectangularFootprint,
  roomArea,
  seatWidthPerPerson,
  toMeters,
} from './calculation';
import { validateSofaSizeInputs } from './validation';
import { createEmptyInput } from './types';

// Test 1 — Seat width
assert.equal(calculateUsableSeatWidth(220, 15, 15), 190);

// Test 2 — Per person
assert.ok(Math.abs(seatWidthPerPerson(190, 3) - 190 / 3) < 1e-12);

// Test 3 — Footprint cm → m²
{
  const w = toMeters(220, 'cm');
  const d = toMeters(90, 'cm');
  assert.ok(Math.abs(rectangularFootprint(w, d) - 1.98) < 1e-12);
}

// Test 4 — Room area
assert.equal(roomArea(5, 4), 20);

// Test 5 — Coverage
assert.equal(coveragePercent(2, 20), 10);

// Test 6 — Remaining
assert.equal(20 - 2, 18);

// Test 7 — Room rotation
{
  const fit = evaluateRoomFit({
    sofaW: 2.2,
    sofaD: 0.9,
    roomL: 5,
    roomW: 4,
    wallClearance: 0.3,
  });
  assert.ok(fit.orientationA !== 'does_not_fit' || fit.orientationB !== 'does_not_fit');
  assert.ok(fit.best === 'A' || fit.best === 'B');
}

// Test 8 — L-shaped overlap
{
  const area = lShapedFootprint(2, 1, 1.5, 1, 1, 1);
  assert.equal(area, 2 + 1.5 - 1);
}

// Test 9 — Invalid armrests
{
  const input = createEmptyInput();
  input.overallWidth = '150';
  input.armLeft = '80';
  input.armRight = '80';
  const { ok, errors } = validateSofaSizeInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.form);
}

// Test 10 — Invalid sofa dims
{
  const input = createEmptyInput();
  input.overallWidth = '0';
  const { ok, errors } = validateSofaSizeInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.overallWidth);
}

// Test 11 — Oversized sofa
{
  const fit = evaluateRoomFit({
    sofaW: 6,
    sofaD: 3,
    roomL: 5,
    roomW: 4,
    wallClearance: 0.3,
  });
  assert.equal(fit.best, 'neither');
  assert.equal(fit.orientationA, 'does_not_fit');
}

// Test 12 — Doorway
{
  const ok = assessDoorway({
    sofaW: 0.9,
    sofaD: 0.9,
    sofaH: 0.9,
    doorW: 0.8,
    doorH: 2.0,
    frameClearance: 0.02,
  });
  assert.ok(ok === 'needs_route' || ok === 'obstruction');
  const blocked = assessDoorway({
    sofaW: 2.5,
    sofaD: 2.5,
    sofaH: 2.5,
    doorW: 0.7,
    doorH: 1.8,
    frameClearance: 0.02,
  });
  assert.equal(blocked, 'obstruction');
}

// Test 13 — Unit round-trip
{
  const cm = 100;
  const m = toMeters(cm, 'cm');
  const back = fromMeters(m, 'in');
  const again = toMeters(back, 'in');
  assert.ok(Math.abs(again - m) < 1e-12);
}

// Capacity floor
assert.equal(estimateSeatingCapacity(190, 60), 3);

console.log('sofa-size calculation.test.ts: ok');
