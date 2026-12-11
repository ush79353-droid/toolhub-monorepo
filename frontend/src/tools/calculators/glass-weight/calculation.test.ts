import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateGlassWeight } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('glass-weight', () => {
  it('annealed 40×40×12 mm ×1 → 4.8 kg', () => {
    const r = calculateGlassWeight({
      densityGPerCm3: 2.5,
      shape: 'rectangular',
      heightCm: 40,
      widthCm: 40,
      diameterCm: null,
      thicknessMm: 12,
      quantity: 1,
    });
    assert.equal(r.volumeCm3, 1920);
    assert.equal(r.totalWeightKg, 4.8);
  });

  it('Omni window glass aquarium: 40×40×12 mm ×5 → 24.096 kg', () => {
    const r = calculateGlassWeight({
      densityGPerCm3: 2.51,
      shape: 'rectangular',
      heightCm: 40,
      widthCm: 40,
      diameterCm: null,
      thicknessMm: 12,
      quantity: 5,
    });
    assert.equal(r.weightPerPieceKg, 4.8192);
    assert.equal(r.totalWeightKg, 24.096);
  });
});

{
  const r = calculateGlassWeight({
    ...WORKED_EXAMPLE.inputs,
    diameterCm: WORKED_EXAMPLE.inputs.diameterCm,
  });
  assert.equal(r.volumeCm3, WORKED_EXAMPLE.outputs.volumeCm3);
  assert.ok(
    Math.abs(r.totalWeightKg - WORKED_EXAMPLE.outputs.totalWeightKg) < 1e-6,
  );
  assert.ok(
    Math.abs(r.weightPerPieceKg - WORKED_EXAMPLE.outputs.weightPerPieceKg) <
      1e-6,
  );
}

console.log('glass-weight calculation.test.ts: ok');
