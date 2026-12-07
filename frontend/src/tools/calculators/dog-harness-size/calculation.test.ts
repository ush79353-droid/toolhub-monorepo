import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDogHarnessSize,
  getMaxGirthIn,
  getMinWeightLb,
} from './calculation';

describe('dog-harness-size', () => {
  it('Omni girth 14 in → min weight 5 lb', () => {
    assert.equal(getMinWeightLb(14), 5);
  });

  it('Omni weight 10 lb → max girth 23 in', () => {
    assert.equal(getMaxGirthIn(10), 23);
  });

  it('metric round-trip produces ranges', () => {
    const r = calculateDogHarnessSize({ weightKg: 10, girthCm: 50 });
    assert.ok(r.maxGirthCm > r.minGirthCm);
    assert.ok(r.maxWeightKg >= r.minWeightKg);
  });
});
