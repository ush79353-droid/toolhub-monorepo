import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCatChocolateToxicity,
  classifyDose,
} from './calculation';
import { getChocolateType } from './chocolates';

describe('cat-chocolate-toxicity', () => {
  it('4 kg cat + 10 g milk → 5.75 mg/kg (likely_ok)', () => {
    const r = calculateCatChocolateToxicity({
      weightKg: 4,
      chocolateTypeId: 'milk',
      amountGrams: 10,
    });
    assert.ok(Math.abs(r.doseMgPerKg - 5.75) < 0.01);
    assert.equal(r.band, 'likely_ok');
    assert.ok(Math.abs(r.totalMethylxanthinesMg - 23) < 0.01);
  });

  it('Omni band edges', () => {
    assert.equal(classifyDose(15).band, 'likely_ok');
    assert.equal(classifyDose(15.01).band, 'gi_signs');
    assert.equal(classifyDose(34.02).band, 'tachyarrhythmia');
    assert.equal(classifyDose(45).band, 'seizures');
    assert.equal(classifyDose(55.02).band, 'potentially_lethal');
  });

  it('Merck milk and white concentrations', () => {
    assert.equal(getChocolateType('milk').methylxanthinesMgPerG, 2.3);
    assert.equal(getChocolateType('white').methylxanthinesMgPerG, 0.04);
  });

  it('rejects non-positive inputs', () => {
    assert.throws(() =>
      calculateCatChocolateToxicity({
        weightKg: 0,
        chocolateTypeId: 'milk',
        amountGrams: 1,
      }),
    );
  });
});
