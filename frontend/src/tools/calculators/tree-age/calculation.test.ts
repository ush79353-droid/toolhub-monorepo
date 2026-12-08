import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTreeAge, CM_PER_INCH } from './calculation';

describe('calculateTreeAge', () => {
  it('American elm: 1 inch DBH → age 4', () => {
    const r = calculateTreeAge({
      speciesId: 'american-elm',
      known: 'diameter',
      circumferenceCm: '',
      diameterCm: String(CM_PER_INCH),
    });
    assert.equal(r.growthFactor, 4);
    assert.equal(r.diameterInches, 1);
    assert.equal(r.ageYears, 4);
  });

  it('circumference π inches → diameter 1 inch → white oak age 5', () => {
    const circCm = Math.PI * CM_PER_INCH;
    const r = calculateTreeAge({
      speciesId: 'white-oak',
      known: 'circumference',
      circumferenceCm: String(circCm),
      diameterCm: '',
    });
    assert.equal(r.growthFactor, 5);
    assert.ok(Math.abs(r.diameterInches - 1) < 1e-9);
    assert.equal(r.ageYears, 5);
  });

  it('white oak 15 inch DBH → 75 years (Omni FAQ)', () => {
    const r = calculateTreeAge({
      speciesId: 'white-oak',
      known: 'diameter',
      circumferenceCm: '',
      diameterCm: String(15 * CM_PER_INCH),
    });
    assert.equal(r.ageYears, 75);
  });

  it('rejects unknown species and non-positive measure', () => {
    assert.throws(() =>
      calculateTreeAge({
        speciesId: 'nope',
        known: 'diameter',
        circumferenceCm: '',
        diameterCm: '10',
      }),
    );
    assert.throws(() =>
      calculateTreeAge({
        speciesId: 'american-elm',
        known: 'circumference',
        circumferenceCm: '0',
        diameterCm: '',
      }),
    );
  });
});
