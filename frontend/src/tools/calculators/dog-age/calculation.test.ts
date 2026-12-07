import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDogAge,
  labradorDogToHuman,
  otherDogToHuman,
} from './calculation';

describe('dog-age', () => {
  it('Labrador 5y ≈ 16*ln(5)+31', () => {
    const expected = 16 * Math.log(5) + 31;
    assert.ok(Math.abs(labradorDogToHuman(5) - expected) < 1e-9);
    const r = calculateDogAge({
      breed: 'labrador',
      size: 'medium',
      direction: 'dog_to_human',
      value: 5,
    });
    assert.ok(Math.abs(r.humanYears - expected) < 1e-4);
  });

  it('Omni chart: medium 7y → 47', () => {
    assert.equal(otherDogToHuman(7, 'medium'), 47);
  });

  it('rejects size chart above 19', () => {
    assert.throws(() =>
      calculateDogAge({
        breed: 'other',
        size: 'small',
        direction: 'dog_to_human',
        value: 20,
      }),
    );
  });
});
