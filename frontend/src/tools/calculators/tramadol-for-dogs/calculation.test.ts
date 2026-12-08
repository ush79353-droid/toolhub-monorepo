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

  it('22 lb ≈ 9.979 kg → matches Omni article ≈20 / 50 / 100 mg', () => {
    // 22 lb = 22 / 2.2046226218 kg
    const kg = 22 / 2.2046226218;
    const r = calculateTramadolForDogs({ weightKg: String(kg) });
    assert.ok(Math.abs(r.minimumDoseMg - 20) < 0.05);
    assert.ok(Math.abs(r.maximumDoseMg - 50) < 0.05);
    assert.ok(Math.abs(r.maximumDoseAllowedMg - 100) < 0.05);
  });

  it('rejects empty or non-positive weight', () => {
    assert.throws(() => calculateTramadolForDogs({ weightKg: '' }));
    assert.throws(() => calculateTramadolForDogs({ weightKg: '0' }));
    assert.throws(() => calculateTramadolForDogs({ weightKg: '-3' }));
  });
});
