import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTramadolForDogs } from './calculation';

describe('calculateTramadolForDogs', () => {
  it('10 kg → 20 / 50 / 100 mg; 0.8 × 25 mg tablets at min', () => {
    const r = calculateTramadolForDogs({ weightKg: '10' });
    assert.equal(r.minimumDoseMg, 20);
    assert.equal(r.maximumDoseMg, 50);
    assert.equal(r.maximumDoseAllowedMg, 100);
    assert.equal(r.minimumDoseTablets25mg, 0.8);
  });

  it('5 kg → 10 / 25 / 50 mg', () => {
    const r = calculateTramadolForDogs({ weightKg: '5' });
    assert.equal(r.minimumDoseMg, 10);
    assert.equal(r.maximumDoseMg, 25);
    assert.equal(r.maximumDoseAllowedMg, 50);
  });

  it('rejects empty or non-positive weight', () => {
    assert.throws(() => calculateTramadolForDogs({ weightKg: '' }));
    assert.throws(() => calculateTramadolForDogs({ weightKg: '0' }));
    assert.throws(() => calculateTramadolForDogs({ weightKg: '-3' }));
  });
});
