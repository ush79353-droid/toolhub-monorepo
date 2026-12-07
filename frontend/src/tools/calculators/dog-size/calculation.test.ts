import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDogSize } from './calculation';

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
