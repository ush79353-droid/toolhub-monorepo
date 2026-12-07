import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  KG_PER_LB,
  calculateCephalexinForCats,
  weightToKg,
} from './calculation';

describe('cephalexin-for-cats', () => {
  it('Omni example: 2 lb @ 15 mg/kg liquid 125 → ≈13.6 mg, 27 mg/day, ≈0.54 mL', () => {
    const kg = weightToKg(2, 'lb');
    const r = calculateCephalexinForCats({
      weightKg: kg,
      doseBaseMgPerKg: 15,
      drugType: 'liquid_125',
    });
    assert.ok(Math.abs(kg - 2 * KG_PER_LB) < 1e-12);
    assert.ok(Math.abs(r.amountPerDoseMg - kg * 15) < 1e-3);
    assert.ok(Math.abs(r.dailyDosageMg - r.amountPerDoseMg * 2) < 1e-3);
    // 125 mg / 5 mL = 25 mg/mL
    assert.ok(Math.abs(r.medicinePerDose - r.amountPerDoseMg / 25) < 1e-3);
    assert.ok(Math.abs(r.amountPerDoseMg - 13.61) < 0.02);
    assert.ok(Math.abs(r.dailyDosageMg - 27.22) < 0.05);
    assert.equal(r.medicineUnit, 'mL');
  });

  it('FAQ: 5 lb @ 15 mg/kg → 34.02 mg / 68.04 mg day', () => {
    const kg = 5 * 0.453592;
    const r = calculateCephalexinForCats({
      weightKg: kg,
      doseBaseMgPerKg: 15,
      drugType: 'tablets_250',
    });
    assert.ok(Math.abs(r.amountPerDoseMg - 34.02) < 0.02);
    assert.ok(Math.abs(r.dailyDosageMg - 68.04) < 0.04);
    assert.equal(r.medicineUnit, 'tablets');
    assert.ok(Math.abs(r.medicinePerDose - r.amountPerDoseMg / 250) < 1e-4);
  });

  it('warns outside 15–35 mg/kg', () => {
    const r = calculateCephalexinForCats({
      weightKg: 4,
      doseBaseMgPerKg: 10,
      drugType: 'liquid_125',
    });
    assert.ok(r.rangeWarning != null);
  });

  it('rejects non-positive weight', () => {
    assert.throws(() =>
      calculateCephalexinForCats({
        weightKg: 0,
        doseBaseMgPerKg: 15,
        drugType: 'liquid_125',
      }),
    );
  });
});
