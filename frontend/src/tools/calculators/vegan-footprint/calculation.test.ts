import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { OMNI_PER_DAY, calculateVeganFootprint } from './calculation';

describe('calculateVeganFootprint', () => {
  it('365 days matches Omni imperial factors converted to metric', () => {
    const r = calculateVeganFootprint(365);
    assert.equal(r.animalLives, 365);
    assert.ok(
      Math.abs(r.waterL - 365 * OMNI_PER_DAY.waterGallons * 3.785411784) < 0.02,
    );
    assert.ok(
      Math.abs(r.co2Kg - 365 * OMNI_PER_DAY.co2Lb * 0.45359237) < 0.02,
    );
  });
});
