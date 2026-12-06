import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDeckStain } from './calculation';

describe('Deck stain', () => {
  it('20×20 ft, 1 coat, 175 ft²/gal → 400/175 gal', () => {
    const result = calculateDeckStain({
      floorLengthFt: 20,
      floorWidthFt: 20,
      railingAreaFt2: 0,
      stepsAreaFt2: 0,
      coats: 1,
      coverageFt2PerGal: 175,
    });
    assert.equal(result.totalAreaFt2, 400);
    assert.equal(result.gallons, Math.round((400 / 175) * 1000) / 1000);
  });

  it('adds railing and steps before dividing by coverage', () => {
    const result = calculateDeckStain({
      floorLengthFt: 10,
      floorWidthFt: 10,
      railingAreaFt2: 40,
      stepsAreaFt2: 10,
      coats: 2,
      coverageFt2PerGal: 175,
    });
    assert.equal(result.totalAreaFt2, 150);
    assert.equal(result.gallons, Math.round(((150 * 2) / 175) * 1000) / 1000);
  });
});
