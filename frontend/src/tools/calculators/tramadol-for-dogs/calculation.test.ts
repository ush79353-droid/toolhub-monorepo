import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTramadolForDogs } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const r = calculateTramadolForDogs({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(r.weightKg - WORKED_EXAMPLE.outputs.weightKg) < 1e-6);
  assert.ok(
    Math.abs(r.minimumDoseMg - WORKED_EXAMPLE.outputs.minimumDoseMg) < 1e-6,
  );
  assert.ok(
    Math.abs(r.maximumDoseMg - WORKED_EXAMPLE.outputs.maximumDoseMg) < 1e-6,
  );
  assert.ok(
    Math.abs(
      r.maximumDoseAllowedMg - WORKED_EXAMPLE.outputs.maximumDoseAllowedMg,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      r.minimumDoseTablets25mg - WORKED_EXAMPLE.outputs.minimumDoseTablets25mg,
    ) < 1e-6,
  );
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('tramadol-for-dogs calculation.test.ts: ok');
