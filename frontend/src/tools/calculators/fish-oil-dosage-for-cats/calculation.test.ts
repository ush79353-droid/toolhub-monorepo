import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFishOilDosageForCats } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('fish-oil-dosage-for-cats', () => {
  it('dose = 40 mg/kg', () => {
    const r = calculateFishOilDosageForCats({ weightKg: 4 });
    assert.equal(r.doseMg, 160);
  });

  it('rejects non-positive weight', () => {
    assert.throws(() => calculateFishOilDosageForCats({ weightKg: 0 }));
  });
});

{
  const r = calculateFishOilDosageForCats(WORKED_EXAMPLE.inputs);
  assert.equal(r.weightKg, WORKED_EXAMPLE.outputs.weightKg);
  assert.equal(r.doseMg, WORKED_EXAMPLE.outputs.doseMg);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
