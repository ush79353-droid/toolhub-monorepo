import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { OMNI_PER_DAY, calculateVeganFootprint } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const worked = calculateVeganFootprint(WORKED_EXAMPLE.inputs.days);
  assert.equal(worked.animalLives, WORKED_EXAMPLE.outputs.animalLives);
  assert.ok(Math.abs(worked.co2Kg - WORKED_EXAMPLE.outputs.co2Kg) < 1e-6);
  assert.ok(Math.abs(worked.waterL - WORKED_EXAMPLE.outputs.waterL) < 1e-6);
  assert.ok(Math.abs(worked.grainKg - WORKED_EXAMPLE.outputs.grainKg) < 1e-6);
  assert.ok(Math.abs(worked.forestM2 - WORKED_EXAMPLE.outputs.forestM2) < 1e-6);
}