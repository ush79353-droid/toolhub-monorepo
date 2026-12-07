import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDogWaterIntake } from './calculation';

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
});
