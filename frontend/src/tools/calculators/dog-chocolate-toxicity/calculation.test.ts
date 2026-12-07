import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDogChocolateToxicity,
  classifyDose,
} from './calculation';

describe('dog-chocolate-toxicity', () => {
  it('milk chocolate dose = 2.26×g / kg', () => {
    const r = calculateDogChocolateToxicity({
      weightKg: 10,
      chocolateTypeId: 'milk',
      amountGrams: 100,
    });
    assert.ok(Math.abs(r.totalMethylxanthinesMg - 226) < 0.1);
    assert.ok(Math.abs(r.doseMgPerKg - 22.6) < 0.05);
    assert.equal(r.band, 'gi_signs');
  });

  it('Omni band edges', () => {
    assert.equal(classifyDose(15).band, 'likely_ok');
    assert.equal(classifyDose(15.01).band, 'gi_signs');
    assert.equal(classifyDose(55.01).band, 'potentially_lethal');
  });

  it('rejects non-positive weight', () => {
    assert.throws(() =>
      calculateDogChocolateToxicity({
        weightKg: 0,
        chocolateTypeId: 'milk',
        amountGrams: 10,
      }),
    );
  });
});
