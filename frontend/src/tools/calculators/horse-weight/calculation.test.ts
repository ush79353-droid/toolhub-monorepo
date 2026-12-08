import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateHorseWeight } from './calculation';

describe('horse-weight', () => {
  it('Arabian estimated and ideal weights', () => {
    const r = calculateHorseWeight({
      horseType: 'arabian',
      heightCm: 150,
      neckCm: 90,
      girthCm: 180,
      lengthCm: 160,
    });
    // Independent fixture for Arabian 150/90/180/160 cm
    assert.equal(r.actualWeightKg, 455.16);
    assert.equal(r.idealWeightKg, 467);
  });

  it('rejects non-positive girth', () => {
    assert.throws(() =>
      calculateHorseWeight({
        horseType: 'pony',
        heightCm: 120,
        neckCm: 70,
        girthCm: 0,
        lengthCm: 130,
      }),
    );
  });
});
