import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateConcreteCylinder } from './calculation';

describe('concrete-cylinder', () => {
  it('10×20 cm ×10 → V≈15707.9633 cm³', () => {
    const expected = Math.PI * 5 * 5 * 20 * 10;
    const r = calculateConcreteCylinder({
      diameterCm: 10,
      heightCm: 20,
      quantity: 10,
      supplyMode: 'premix',
      densityKgM3: 2400,
      bagSizeKg: 25,
      wastePct: 5,
      mixId: '1:2:4',
    });
    assert.equal(r.volumeCm3, Math.round(expected * 1e4) / 1e4);
    assert.equal(
      r.volumeWithWasteCm3,
      Math.round(expected * 1.05 * 1e4) / 1e4,
    );
    // weight = 15707.9633*1.05/1e6*2400 ≈ 39.58 kg → 2 bags
    assert.equal(r.bagsNeeded, 2);
  });

  it('site mix 1:2:4 splits 10×20 cm volume by parts', () => {
    const expected = Math.PI * 5 * 5 * 20;
    const r = calculateConcreteCylinder({
      diameterCm: 10,
      heightCm: 20,
      quantity: 1,
      supplyMode: 'site_mix',
      densityKgM3: 2400,
      bagSizeKg: 25,
      wastePct: 0,
      mixId: '1:2:4',
    });
    assert.equal(r.volumeCm3, Math.round(expected * 1e4) / 1e4);
    assert.equal(
      r.cementVolumeCm3,
      Math.round((expected / 7) * 1e4) / 1e4,
    );
    assert.equal(
      r.sandVolumeCm3,
      Math.round(((2 * expected) / 7) * 1e4) / 1e4,
    );
    assert.equal(
      r.gravelVolumeCm3,
      Math.round(((4 * expected) / 7) * 1e4) / 1e4,
    );
  });
});

import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateConcreteCylinder({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(r.volumeCm3 - WORKED_EXAMPLE.outputs.volumeCm3) < 1e-6);
  assert.ok(
    Math.abs(r.volumeWithWasteCm3 - WORKED_EXAMPLE.outputs.volumeWithWasteCm3) <
      1e-6,
  );
  assert.ok(Math.abs(r.weightKg - WORKED_EXAMPLE.outputs.weightKg) < 1e-6);
  assert.equal(r.bagsNeeded, WORKED_EXAMPLE.outputs.bagsNeeded);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
