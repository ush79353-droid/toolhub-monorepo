import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateConcreteWeight } from './calculation';

describe('concrete-weight', () => {
  it('Omni Portland 15 m³ → 34500 kg', () => {
    const r = calculateConcreteWeight({
      volumeM3: 15,
      densityKgM3: 2300,
      densityOverridden: false,
      materialId: 'portland',
    });
    assert.equal(r.weightKg, 34500);
  });

  it('asphalt default density 2243', () => {
    const r = calculateConcreteWeight({
      volumeM3: 1,
      densityKgM3: 2243,
      densityOverridden: false,
      materialId: 'asphalt',
    });
    assert.equal(r.weightKg, 2243);
  });
});
