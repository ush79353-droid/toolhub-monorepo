import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCatCalorie,
  calculateRestingEnergyKcal,
} from './calculation';
import { getCondition } from './conditions';

describe('cat-calorie', () => {
  it('RER for 5 kg = 70 × 5^0.75', () => {
    const expected = 70 * 5 ** 0.75;
    assert.ok(Math.abs(calculateRestingEnergyKcal(5) - expected) < 1e-9);
  });

  it('neutered adult MER = RER × 1.6', () => {
    const r = calculateCatCalorie({
      weightKg: 5,
      conditionId: 'neutered_adult',
    });
    assert.equal(r.coefficient, 1.6);
    assert.ok(
      Math.abs(r.maintenanceEnergyKcal - r.restingEnergyKcal * 1.6) < 0.02,
    );
  });

  it('Omni coefficient table fixtures', () => {
    assert.equal(getCondition('intact_adult').coefficient, 1.8);
    assert.equal(getCondition('weight_loss').coefficient, 1);
    assert.equal(getCondition('kitten_0_4').coefficient, 3);
    assert.equal(getCondition('kitten_4_adult').coefficient, 2);
  });

  it('rejects non-positive weight', () => {
    assert.throws(() => calculateRestingEnergyKcal(0));
  });
});
