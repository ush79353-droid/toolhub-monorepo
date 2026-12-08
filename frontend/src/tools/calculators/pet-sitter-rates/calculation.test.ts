import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePetSitterRates } from './calculation';

describe('pet sitter rates', () => {
  it('2000 PKR / (4h × 5d) = 100 PKR/h', () => {
    const r = calculatePetSitterRates({
      hoursSitting: 4,
      daysOfCare: 5,
      petSittingCost: 2000,
    });
    assert.equal(r.petSittingRate, 100);
  });

  it('rejects non-positive hours', () => {
    assert.throws(() =>
      calculatePetSitterRates({
        hoursSitting: 0,
        daysOfCare: 1,
        petSittingCost: 100,
      }),
    );
  });
});
