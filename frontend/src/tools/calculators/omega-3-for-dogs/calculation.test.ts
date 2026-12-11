import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateOmega3ForDogs } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('omega-3 for dogs', () => {
  it('10 kg NRC 30 → 30 × 10^0.75', () => {
    const r = calculateOmega3ForDogs({
      weightKg: 10,
      purpose: 'nrc',
      customDoseMg: 0,
    });
    const expected = Math.round(10 ** 0.75 * 30 * 1e4) / 1e4;
    assert.equal(r.totalDoseMg, expected);
    assert.equal(r.doseMgPerKg075, 30);
  });

  it('custom dose uses metabolic weight', () => {
    const r = calculateOmega3ForDogs({
      weightKg: 16,
      purpose: 'custom',
      customDoseMg: 100,
    });
    assert.equal(r.totalDoseMg, Math.round(16 ** 0.75 * 100 * 1e4) / 1e4);
  });

  it('rejects non-positive weight', () => {
    assert.throws(() =>
      calculateOmega3ForDogs({
        weightKg: 0,
        purpose: 'nrc',
        customDoseMg: 0,
      }),
    );
  });
});

{
  const example = calculateOmega3ForDogs({ ...WORKED_EXAMPLE.inputs });
  assert.ok(
    Math.abs(
      example.metabolicWeightKg075 - WORKED_EXAMPLE.outputs.metabolicWeightKg075,
    ) < 1e-6,
  );
  assert.equal(example.doseMgPerKg075, WORKED_EXAMPLE.outputs.doseMgPerKg075);
  assert.ok(Math.abs(example.totalDoseMg - WORKED_EXAMPLE.outputs.totalDoseMg) < 1e-6);
}
