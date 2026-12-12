import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSteelWeight } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('steel-weight', () => {
  it('Omni FAQ: 12 mm × 12 m at 7850 → ~10.654 kg', () => {
    const r = calculateSteelWeight({
      steelType: 'c1020',
      shape: 'roundBar',
      diameterMm: 12,
      lengthMm: 12000,
      quantity: 1,
    });
    assert.ok(Math.abs(r.totalWeightKg - 10.654) < 0.01);
  });

  it('Omni square bars: 17 mm × 1.2 m × 20 cold-drawn → ~54.31 kg', () => {
    const r = calculateSteelWeight({
      steelType: 'coldDrawn',
      shape: 'squareBar',
      sideMm: 17,
      lengthMm: 1200,
      quantity: 20,
    });
    assert.ok(Math.abs(r.weightPerPieceKg - 2.7154) < 0.01);
    assert.ok(Math.abs(r.totalWeightKg - 54.308) < 0.05);
  });
});

{
  const example = calculateSteelWeight({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.densityKgM3, WORKED_EXAMPLE.outputs.densityKgM3);
  assert.ok(Math.abs(example.areaMm2 - WORKED_EXAMPLE.outputs.areaMm2) < 1e-6);
  assert.ok(Math.abs(example.volumeMm3 - WORKED_EXAMPLE.outputs.volumeMm3) < 1e-6);
  assert.ok(Math.abs(example.weightPerPieceKg - WORKED_EXAMPLE.outputs.weightPerPieceKg) < 1e-6);
  assert.ok(Math.abs(example.totalWeightKg - WORKED_EXAMPLE.outputs.totalWeightKg) < 1e-6);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('calculation.test.ts: ok');
