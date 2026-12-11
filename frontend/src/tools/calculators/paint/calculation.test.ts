import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePaint } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Paint calculator', () => {
  it('defaults openings: 4×3×2.5 room', () => {
    const r = calculatePaint({
      lengthM: 4,
      widthM: 3,
      ceilingHeightM: 2.5,
      doorHeightCm: 200,
      doorWidthCm: 90,
      doorCount: 1,
      windowHeightCm: 90,
      windowWidthCm: 60,
      windowCount: 1,
      coats: 1,
      efficiencyM2PerL: 16,
      pricePerL: 1000,
    });
    // walls 2*(4+3)*2.5 = 35; doors 1.8; windows 0.54 → 32.66 m²; /16 = 2.04125 L
    assert.equal(r.wallAreaM2, 35);
    assert.equal(r.doorAreaM2, 1.8);
    assert.equal(r.windowAreaM2, 0.54);
    assert.equal(r.paintAreaM2, 32.66);
    assert.equal(r.paintLiters, 2.0413);
    assert.equal(r.totalCost, 2041.25);
  });
});

{
  const example = calculatePaint({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.wallAreaM2, WORKED_EXAMPLE.outputs.wallAreaM2);
  assert.ok(Math.abs(example.doorAreaM2 - WORKED_EXAMPLE.outputs.doorAreaM2) < 1e-6);
  assert.ok(Math.abs(example.windowAreaM2 - WORKED_EXAMPLE.outputs.windowAreaM2) < 1e-6);
  assert.ok(Math.abs(example.paintAreaM2 - WORKED_EXAMPLE.outputs.paintAreaM2) < 1e-6);
  assert.ok(Math.abs(example.paintLiters - WORKED_EXAMPLE.outputs.paintLiters) < 1e-6);
  assert.equal(example.totalCost, WORKED_EXAMPLE.outputs.totalCost);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
