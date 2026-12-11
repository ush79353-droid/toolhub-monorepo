import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateConcreteWeight } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const r = calculateConcreteWeight({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.weightKg, WORKED_EXAMPLE.outputs.weightKg);
  assert.equal(r.densityKgM3, WORKED_EXAMPLE.outputs.densityKgM3);
  assert.equal(r.densityOverridden, WORKED_EXAMPLE.outputs.densityOverridden);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
