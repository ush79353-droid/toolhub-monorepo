import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDogFood } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('dog-food', () => {
  it('intact 10 kg → RER≈394, MER≈709', () => {
    const r = calculateDogFood({
      typeId: 'intact',
      weightKg: 10,
      caloriesPerCup: null,
    });
    const rer = 70 * 10 ** 0.75;
    assert.ok(Math.abs(r.restingCalories - rer) < 0.05);
    assert.ok(Math.abs(r.totalCalories - rer * 1.8) < 0.1);
  });

  it('cups from kcal density', () => {
    const r = calculateDogFood({
      typeId: 'neutered',
      weightKg: 10,
      caloriesPerCup: 350,
    });
    assert.ok(r.cupsPerDay != null);
    assert.ok(Math.abs(r.cupsPerDay! - r.totalCalories / 350) < 0.01);
  });

  it('rejects non-positive weight', () => {
    assert.throws(() =>
      calculateDogFood({
        typeId: 'senior',
        weightKg: 0,
        caloriesPerCup: null,
      }),
    );
  });
});

const worked = calculateDogFood(WORKED_EXAMPLE.inputs);
assert.ok(Math.abs(worked.restingCalories - WORKED_EXAMPLE.outputs.restingCalories) < 1e-6);
assert.ok(Math.abs(worked.totalCalories - WORKED_EXAMPLE.outputs.totalCalories) < 1e-6);
assert.ok(Math.abs(worked.factor - WORKED_EXAMPLE.outputs.factor) < 1e-6);
assert.equal(worked.typeLabel, WORKED_EXAMPLE.outputs.typeLabel);
assert.equal(worked.cupsPerDay, WORKED_EXAMPLE.outputs.cupsPerDay);
assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);
