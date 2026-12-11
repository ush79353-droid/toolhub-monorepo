import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDogHarnessSize,
  getMaxGirthIn,
  getMinWeightLb,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

const worked = calculateDogHarnessSize(WORKED_EXAMPLE.inputs);
assert.ok(Math.abs(worked.minWeightKg - WORKED_EXAMPLE.outputs.minWeightKg) < 1e-6);
assert.ok(Math.abs(worked.maxWeightKg - WORKED_EXAMPLE.outputs.maxWeightKg) < 1e-6);
assert.ok(Math.abs(worked.minGirthCm - WORKED_EXAMPLE.outputs.minGirthCm) < 1e-6);
assert.ok(Math.abs(worked.maxGirthCm - WORKED_EXAMPLE.outputs.maxGirthCm) < 1e-6);
assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);
