import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFishOilDosageForCats } from './calculation';

describe('fish-oil-dosage-for-cats', () => {
  it('dose = 40 mg/kg', () => {
    const r = calculateFishOilDosageForCats({ weightKg: 4 });
    assert.equal(r.doseMg, 160);
  });

  it('rejects non-positive weight', () => {
    assert.throws(() => calculateFishOilDosageForCats({ weightKg: 0 }));
  });
});
