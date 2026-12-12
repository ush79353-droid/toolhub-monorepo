import assert from 'node:assert/strict';
import {
  calculateArea,
  calculateExtendedFootprintArea,
  calculateMaterial,
  calculateRoofPitchAngle,
  calculateRoofSlopeFactorFromAngle,
  calculateRoofSlopeFactorFromPitch,
  materialFromAreaResult,
  PITCH_RISES,
  slopeTableRow,
} from './calculation';
import {
  createBlankAreaInput,
  createDefaultAreaInput,
  createDefaultMaterialInput,
} from './types';
import { convertArea, toMeters } from './units';
import {
  clearArea,
  clearMaterial,
  evaluateArea,
  evaluateMaterial,
  resetArea,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function almost(a: number, b: number, eps = 1e-6) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

// TEST 1 — 200 m², 6/12
{
  const r = calculateArea({
    ...createDefaultAreaInput(),
    baseArea: '200',
    pitchRise: 6,
    eaves: '0',
    squareFootprintApprox: false,
  });
  almost(r.roofAreaM2, 200 * Math.sqrt(1 + (6 / 12) ** 2), 1e-9);
  almost(r.roofAreaM2, 223.606797749979, 1e-6);
}

// TEST 2 — 12/12
{
  const r = calculateArea({
    ...createDefaultAreaInput(),
    pitchRise: 12,
    eaves: '0',
  });
  almost(r.roofAreaM2, 200 * Math.SQRT2, 1e-9);
}

// TEST 3 — 0/12
{
  const r = calculateArea({
    ...createDefaultAreaInput(),
    pitchRise: 0,
    eaves: '0',
  });
  almost(r.roofAreaM2, 200, 1e-12);
}

// TEST 4 — angle for 6/12
{
  almost(calculateRoofPitchAngle(6), (Math.atan(0.5) * 180) / Math.PI, 1e-12);
}

// TEST 5 — all pitches 1–24
{
  for (const rise of PITCH_RISES) {
    if (rise === 0) continue;
    const row = slopeTableRow(rise);
    almost(row.factor, calculateRoofSlopeFactorFromPitch(rise), 5e-4);
    almost(row.angle, Number(calculateRoofPitchAngle(rise).toFixed(1)), 0.15);
  }
}

// TEST 6 — angle 0°
{
  const r = calculateArea({
    ...createDefaultAreaInput(),
    mode: 'angle',
    angleDeg: '0',
    eaves: '0',
  });
  almost(r.roofAreaM2, 200, 1e-12);
}

// TEST 7 — angle 45°
{
  const r = calculateArea({
    ...createDefaultAreaInput(),
    mode: 'angle',
    angleDeg: '45',
    eaves: '0',
  });
  almost(r.roofAreaM2, 200 * Math.SQRT2, 1e-9);
  almost(calculateRoofSlopeFactorFromAngle(45), Math.SQRT2, 1e-12);
}

// TEST 8 — invalid angle
{
  assert.throws(() => calculateRoofSlopeFactorFromAngle(90));
  const bad = evaluateArea({
    ...createDefaultAreaInput(),
    mode: 'angle',
    angleDeg: '90',
  });
  assert.equal(bad.result, null);
}

// TEST 9 — waste 10%
{
  const r = calculateMaterial({
    ...createDefaultMaterialInput(),
    roofArea: '200',
    wasteEnabled: true,
    wastePercent: '10',
  });
  almost(r.requiredAreaM2, 220, 1e-12);
}

// TEST 10 — waste 0
{
  const r = calculateMaterial({
    ...createDefaultMaterialInput(),
    wasteEnabled: false,
  });
  almost(r.requiredAreaM2, 200, 1e-12);
}

// TEST 11 — packages
{
  const r = calculateMaterial({
    ...createDefaultMaterialInput(),
    wasteEnabled: false,
    packageEnabled: true,
    coveragePerPackage: '50',
    coverageUnit: 'm2',
  });
  assert.equal(r.packages, 4);
}

// TEST 12 — price
{
  const r = calculateMaterial({
    ...createDefaultMaterialInput(),
    wasteEnabled: true,
    wastePercent: '10',
    price: '10',
    priceUnit: 'm2',
  });
  almost(r.cost!, 2200, 1e-9);
}

// TEST 13–16 units
{
  almost(convertArea(1, 'm2', 'ft2'), 1 / (0.3048 * 0.3048), 1e-12);
  almost(convertArea(1, 'ft2', 'm2'), 0.3048 * 0.3048, 1e-12);
  almost(toMeters(1, 'ft'), 0.3048, 1e-12);
  almost(toMeters(100, 'cm'), 1, 1e-12);
}

// TEST 17 — price across units (area calc)
{
  const r = calculateArea({
    ...createDefaultAreaInput(),
    eaves: '0',
    price: '5',
    priceUnit: 'ft2',
  });
  assert.ok(r.cost != null && r.cost > 0);
}

// TEST 18 — mode switch state via defaults
{
  const pitch = createDefaultAreaInput();
  assert.equal(pitch.mode, 'pitch');
  const angle = { ...pitch, mode: 'angle' as const, angleDeg: '26.565' };
  const r = calculateArea({ ...angle, eaves: '0' });
  almost(r.roofAreaM2, 200 * calculateRoofSlopeFactorFromPitch(6), 1e-3);
}

// TEST 19 — independent blank/default
{
  assert.equal(createBlankAreaInput().baseArea, '');
  assert.equal(createDefaultMaterialInput().wastePercent, '10');
}

// TEST 20 — clear / reset
{
  assert.equal(clearArea().baseArea, '');
  assert.equal(resetArea().baseArea, '200');
  assert.equal(clearMaterial().roofArea, '');
}

// TEST 21 — transfer
{
  const area = calculateArea({
    ...createDefaultAreaInput(),
    eaves: '0',
  });
  const next = materialFromAreaResult(area, createDefaultMaterialInput());
  const mat = calculateMaterial({ ...next, wasteEnabled: false });
  almost(mat.roofAreaM2, area.roofAreaM2, 1e-9);
}

// TEST 22 — validation
{
  const bad = evaluateMaterial({
    ...createDefaultMaterialInput(),
    roofArea: '-1',
  });
  assert.equal(bad.result, null);
}

// Eaves square approx
{
  const side = Math.sqrt(200);
  const extended = (side + 1) ** 2;
  almost(calculateExtendedFootprintArea(200, 0.5), (side + 1) ** 2, 1e-12);
  const r = calculateArea({
    ...createDefaultAreaInput(),
    eaves: '0.5',
    eavesUnit: 'm',
    squareFootprintApprox: true,
    pitchRise: 6,
  });
  almost(
    r.roofAreaM2,
    extended * calculateRoofSlopeFactorFromPitch(6),
    1e-9,
  );
  assert.equal(r.eavesApplied, true);
}

{
  const r = calculateArea(WORKED_EXAMPLE.inputs);
  assert.equal(r.baseAreaM2, WORKED_EXAMPLE.outputs.baseAreaM2);
  assert.equal(r.pitchRise, WORKED_EXAMPLE.outputs.pitchRise);
  assert.equal(r.pitchLabel, WORKED_EXAMPLE.outputs.pitchLabel);
  assert.ok(Math.abs(r.angleDeg - WORKED_EXAMPLE.outputs.angleDeg) < 1e-6);
  assert.ok(Math.abs(r.slopeFactor - WORKED_EXAMPLE.outputs.slopeFactor) < 1e-6);
  assert.equal(r.eavesApplied, WORKED_EXAMPLE.outputs.eavesApplied);
  assert.ok(Math.abs(r.roofAreaM2 - WORKED_EXAMPLE.outputs.roofAreaM2) < 1e-6);
  assert.ok(
    Math.abs(r.roofAreaDisplay - WORKED_EXAMPLE.outputs.roofAreaDisplay) < 1e-6,
  );
  assert.equal(r.cost, WORKED_EXAMPLE.outputs.cost);
  assert.equal(r.primaryValue, WORKED_EXAMPLE.outputs.primaryValue);
}

console.log('roofing calculation.test.ts: ok');
