import assert from 'node:assert/strict';
import {
  calculateAreaFromDimensions,
  calculateMulch,
  calculateMulchCost,
  calculateMulchVolume,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type MulchInput,
} from './types';
import { WORKED_EXAMPLE } from './worked-example';
import {
  convertArea,
  depthToMeters,
  fromM3,
  toM2,
  toMeters,
} from './units';
import {
  clearMulchCalculator,
  evaluateMulch,
  resetMulchCalculator,
} from './validation';

function almost(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

function base(partial: Partial<MulchInput> = {}): MulchInput {
  return { ...createDefaultInput(), ...partial };
}

// TEST 1 — total area 200 m² × 2 cm
{
  const r = calculateMulch(base({ mode: 'total', totalArea: '200', depth: '2' }));
  almost(r.volumeM3, 4);
}

// TEST 2 — dimensions 20×10 m × 2 cm
{
  const r = calculateMulch(
    base({
      mode: 'dimensions',
      length: '20',
      width: '10',
      depth: '2',
      depthUnit: 'cm',
    }),
  );
  almost(r.areaM2, 200);
  almost(r.volumeM3, 4);
}

// TEST 3 — 5 cm depth
{
  const r = calculateMulch(base({ depth: '5' }));
  almost(r.volumeM3, 10);
}

// TEST 4 — square feet + inches
{
  const areaM2 = toM2(1000, 'ft2');
  const depthM = depthToMeters(2, 'in');
  const vol = calculateMulchVolume(areaM2, depthM);
  const r = calculateMulch(
    base({
      mode: 'total',
      totalArea: '1000',
      totalAreaUnit: 'ft2',
      depth: '2',
      depthUnit: 'in',
    }),
  );
  almost(r.volumeM3, vol);
  almost(r.volumeM3, areaM2 * depthM);
}

// TEST 5 — cubic yards ≈ 5.23
{
  const r = calculateMulch(base({}));
  almost(r.volumeYd3, 4 / (0.9144 ** 3), 1e-9);
  almost(r.volumeYd3, 5.23, 0.01);
}

// TEST 6 — liters
{
  const r = calculateMulch(base({}));
  almost(r.volumeL, 4000);
}

// TEST 7 — price per m³
{
  const r = calculateMulch(base({ price: '50', priceUnit: 'm3' }));
  almost(r.cost!, 200);
}

// TEST 8 — price per yd³
{
  const r = calculateMulch(base({ price: '10', priceUnit: 'yd3' }));
  almost(r.cost!, fromM3(4, 'yd3') * 10, 1e-9);
  almost(calculateMulchCost(4, 10, 'yd3'), fromM3(4, 'yd3') * 10);
}

// TEST 9–10 — mode switch persistence (state kept in form; verify both modes)
{
  const total = calculateMulch(base({ mode: 'total' }));
  const dims = calculateMulch(base({ mode: 'dimensions' }));
  almost(total.volumeM3, dims.volumeM3);
  const kept = base({ mode: 'dimensions', totalArea: '999' });
  assert.equal(kept.totalArea, '999');
}

// TEST 11 — clear / reset
{
  assert.equal(clearMulchCalculator().totalArea, '');
  assert.equal(resetMulchCalculator().totalArea, '200');
  assert.equal(createBlankInput().mode, 'total');
}

// TEST 12 — validation
{
  assert.equal(evaluateMulch(base({ totalArea: '-1' })).result, null);
  assert.equal(evaluateMulch(base({ totalArea: '0' })).result, null);
  assert.equal(
    evaluateMulch(base({ mode: 'dimensions', length: '-2' })).result,
    null,
  );
  assert.equal(evaluateMulch(base({ depth: '0' })).result, null);
  assert.equal(evaluateMulch(base({ depth: '' })).result, null);
  assert.throws(() => calculateAreaFromDimensions(0, 'm', 10, 'm'));
}

// TEST 13 — unit conversions
{
  almost(convertArea(1, 'm2', 'ft2'), 1 / (0.3048 ** 2));
  almost(toMeters(100, 'cm'), 1);
  almost(depthToMeters(2, 'cm'), 0.02);
  almost(fromM3(1, 'ft3'), 1 / (0.3048 ** 3));
  almost(fromM3(1, 'L'), 1000);
  almost(toM2(1, 'acre'), 4046.8564224);
}

// Zero price is valid cost 0
{
  const r = calculateMulch(base({ price: '0' }));
  almost(r.cost!, 0);
}

{
  const r = calculateMulch(
    base({
      mode: WORKED_EXAMPLE.inputs.mode,
      totalArea: WORKED_EXAMPLE.inputs.totalArea,
      totalAreaUnit: WORKED_EXAMPLE.inputs.totalAreaUnit,
      depth: WORKED_EXAMPLE.inputs.depth,
      depthUnit: WORKED_EXAMPLE.inputs.depthUnit,
    }),
  );
  assert.equal(r.areaM2, WORKED_EXAMPLE.outputs.areaM2);
  assert.ok(Math.abs(r.depthM - WORKED_EXAMPLE.outputs.depthM) < 1e-6);
  assert.ok(Math.abs(r.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
  assert.ok(Math.abs(r.volumeYd3 - WORKED_EXAMPLE.outputs.volumeYd3) < 1e-6);
  assert.equal(r.volumeL, WORKED_EXAMPLE.outputs.volumeL);
  assert.equal(r.primaryValue, WORKED_EXAMPLE.outputs.primaryValue);
}

console.log('mulch calculation.test.ts: ok');
