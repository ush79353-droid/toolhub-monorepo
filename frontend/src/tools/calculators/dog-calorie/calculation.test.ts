import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDogCalorie } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('dog-calorie', () => {
  it('moderate-low 10 kg → 110×10^0.75', () => {
    const expected = 110 * 10 ** 0.75;
    const r = calculateDogCalorie({
      activityId: 'moderate_low',
      weightKg: 10,
      energyKcalPer100g: null,
      days: null,
    });
    assert.ok(Math.abs(r.kcalPerDay - expected) < 0.05);
  });

  it('food grams from energy density', () => {
    const r = calculateDogCalorie({
      activityId: 'low',
      weightKg: 10,
      energyKcalPer100g: 350,
      days: 7,
    });
    const kcal = 95 * 10 ** 0.75;
    assert.ok(Math.abs(r.gramsPerDay! - (kcal * 100) / 350) < 0.05);
    assert.ok(Math.abs(r.gramsForDays! - r.gramsPerDay! * 7) < 0.05);
  });

  it('rejects non-positive weight', () => {
    assert.throws(() =>
      calculateDogCalorie({
        activityId: 'low',
        weightKg: 0,
        energyKcalPer100g: null,
        days: null,
      }),
    );
  });
});

const worked = calculateDogCalorie(WORKED_EXAMPLE.inputs);
assert.ok(Math.abs(worked.kcalPerDay - WORKED_EXAMPLE.outputs.kcalPerDay) < 1e-6);
assert.equal(worked.activityLabel, WORKED_EXAMPLE.outputs.activityLabel);
assert.equal(worked.factor, WORKED_EXAMPLE.outputs.factor);
assert.equal(worked.gramsPerDay, WORKED_EXAMPLE.outputs.gramsPerDay);
assert.equal(worked.gramsForDays, WORKED_EXAMPLE.outputs.gramsForDays);
assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);
