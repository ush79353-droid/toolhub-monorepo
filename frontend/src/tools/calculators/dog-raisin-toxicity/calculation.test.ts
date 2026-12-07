import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDogRaisinToxicity } from './calculation';

describe('dog-raisin-toxicity', () => {
  it('Affenpinscher ~3.63 kg Standard ≈ 10.16 raisins', () => {
    const r = calculateDogRaisinToxicity({
      weightKg: 3.62873896,
      raisinSize: 'standard',
    });
    assert.ok(Math.abs(r.toxicAmountGrams - 10.160468) < 1e-4);
    assert.ok(Math.abs(r.approximateRaisinCount - 10.160468) < 1e-4);
  });

  it('Labrador ~24.95 kg Small ≈ 139.7 raisins', () => {
    const r = calculateDogRaisinToxicity({
      weightKg: 24.94758035,
      raisinSize: 'small',
    });
    assert.ok(Math.abs(r.approximateRaisinCount - 139.70645) < 0.01);
  });

  it('rejects non-positive weight', () => {
    assert.throws(() =>
      calculateDogRaisinToxicity({ weightKg: 0, raisinSize: 'standard' }),
    );
  });
});
