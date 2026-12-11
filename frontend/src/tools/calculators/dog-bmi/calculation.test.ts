import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDogBmi, dogBmiFromMetric } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('dog-bmi', () => {
  it('Omni example 40 lb / 20.9 in ≈ 1.91', () => {
    const heightCm = 20.9 * 2.54;
    const weightKg = 40 * 0.45;
    const bmi = dogBmiFromMetric(weightKg, heightCm);
    assert.ok(Math.abs(bmi - 40 / 20.9) < 1e-9);
    assert.ok(Math.abs(bmi - 1.9138756) < 0.01);
  });

  it('Affenpinscher healthy band', () => {
    const r = calculateDogBmi({
      breedId: 'affenpinscher',
      heightCm: 25,
      weightKg: 3,
    });
    // 3/0.45 / (25/2.54) ≈ 0.677
    assert.equal(r.status, 'healthy');
  });

  it('rejects non-positive height', () => {
    assert.throws(() =>
      calculateDogBmi({
        breedId: 'affenpinscher',
        heightCm: 0,
        weightKg: 3,
      }),
    );
  });
});

const worked = calculateDogBmi(WORKED_EXAMPLE.inputs);
assert.ok(Math.abs(worked.bmi - WORKED_EXAMPLE.outputs.bmi) < 1e-6);
assert.equal(worked.breedName, WORKED_EXAMPLE.outputs.breedName);
assert.ok(Math.abs(worked.rangeLow - WORKED_EXAMPLE.outputs.rangeLow) < 1e-6);
assert.ok(Math.abs(worked.rangeHigh - WORKED_EXAMPLE.outputs.rangeHigh) < 1e-6);
assert.equal(worked.status, WORKED_EXAMPLE.outputs.status);
assert.equal(worked.statusLabel, WORKED_EXAMPLE.outputs.statusLabel);
assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);
