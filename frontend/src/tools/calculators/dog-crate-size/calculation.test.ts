import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDogCrateSize } from './calculation';

describe('dog-crate-size', () => {
  it('medium clearance adds 7.6 cm', () => {
    const r = calculateDogCrateSize({
      heightCm: 40,
      lengthCm: 60,
      clearanceId: 'medium',
    });
    assert.equal(r.minHeightCm, 47.6);
    assert.equal(r.minLengthCm, 67.6);
  });

  it('small clearance 5.1 cm', () => {
    const r = calculateDogCrateSize({
      heightCm: 20,
      lengthCm: 30,
      clearanceId: 'small',
    });
    assert.equal(r.minHeightCm, 25.1);
  });

  it('rejects non-positive length', () => {
    assert.throws(() =>
      calculateDogCrateSize({
        heightCm: 40,
        lengthCm: 0,
        clearanceId: 'large',
      }),
    );
  });
});
