import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDogSize } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('dog-size', () => {
  it('8 weeks / 4 kg → 26 kg adult (±10%)', () => {
    const r = calculateDogSize({ ageWeeks: 8, weightKg: 4 });
    assert.equal(r.adultWeightKg, 26);
    assert.equal(r.adultWeightLowKg, 23.4);
    assert.equal(r.adultWeightHighKg, 28.6);
  });

  it('rejects non-positive age', () => {
    assert.throws(() => calculateDogSize({ ageWeeks: 0, weightKg: 4 }));
  });

  it('rejects non-positive weight', () => {
    assert.throws(() => calculateDogSize({ ageWeeks: 8, weightKg: -1 }));
  });
});

const example = calculateDogSize(WORKED_EXAMPLE.inputs);
assert.equal(example.ageWeeks, WORKED_EXAMPLE.outputs.ageWeeks);
assert.equal(example.weightKg, WORKED_EXAMPLE.outputs.weightKg);
assert.equal(example.adultWeightKg, WORKED_EXAMPLE.outputs.adultWeightKg);
assert.ok(
  Math.abs(example.adultWeightLowKg - WORKED_EXAMPLE.outputs.adultWeightLowKg) <
    1e-6,
);
assert.ok(
  Math.abs(
    example.adultWeightHighKg - WORKED_EXAMPLE.outputs.adultWeightHighKg,
  ) < 1e-6,
);
assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
