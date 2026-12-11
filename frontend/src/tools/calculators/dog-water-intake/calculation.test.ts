import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDogWaterIntake } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('dog-water-intake', () => {
  it('10 kg medium → 500 mL/day', () => {
    const r = calculateDogWaterIntake({ weightKg: 10, activity: 'medium' });
    assert.equal(r.dailyWaterMl, 500);
    assert.equal(r.activityFactorMlPerKg, 50);
  });

  it('activity factors 40/50/60', () => {
    assert.equal(
      calculateDogWaterIntake({ weightKg: 1, activity: 'low' }).dailyWaterMl,
      40,
    );
    assert.equal(
      calculateDogWaterIntake({ weightKg: 1, activity: 'high' }).dailyWaterMl,
      60,
    );
  });

  it('rejects non-positive weight', () => {
    assert.throws(() =>
      calculateDogWaterIntake({ weightKg: 0, activity: 'medium' }),
    );
  });

  it('locks WORKED_EXAMPLE to engine output', () => {
    const r = calculateDogWaterIntake(WORKED_EXAMPLE.inputs);
    assert.equal(r.weightKg, WORKED_EXAMPLE.outputs.weightKg);
    assert.equal(r.activity, WORKED_EXAMPLE.outputs.activity);
    assert.equal(
      r.activityFactorMlPerKg,
      WORKED_EXAMPLE.outputs.activityFactorMlPerKg,
    );
    assert.equal(r.dailyWaterMl, WORKED_EXAMPLE.outputs.dailyWaterMl);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
