import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCephalexinForDogs } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('cephalexin-for-dogs', () => {
  it('10 kg @ 15 mg/kg chewable 150 → 150 mg, 300 mg/day, 1 tablet', () => {
    const r = calculateCephalexinForDogs({
      weightKg: 10,
      drugType: 'chewable_150',
    });
    assert.equal(r.amountPerDoseMg, 150);
    assert.equal(r.dailyDosageMg, 300);
    assert.ok(Math.abs(r.medicinePerDose - 1) < 1e-6);
    assert.ok(Math.abs(r.medicinePerDay - 2) < 1e-6);
  });

  it('chart: 33 kg → 495 mg ≈ 500 mg tablet class', () => {
    const r = calculateCephalexinForDogs({
      weightKg: 33,
      drugType: 'tablets_500',
    });
    assert.equal(r.amountPerDoseMg, 495);
    assert.ok(Math.abs(r.medicinePerDose - 495 / 500) < 1e-3);
  });

  it('rejects non-positive weight', () => {
    assert.throws(() =>
      calculateCephalexinForDogs({ weightKg: -1, drugType: 'chewable_150' }),
    );
  });

  it('locks WORKED_EXAMPLE to engine output', () => {
    const r = calculateCephalexinForDogs(WORKED_EXAMPLE.inputs);
    assert.equal(r.weightKg, WORKED_EXAMPLE.outputs.weightKg);
    assert.equal(r.amountPerDoseMg, WORKED_EXAMPLE.outputs.amountPerDoseMg);
    assert.equal(r.dailyDosageMg, WORKED_EXAMPLE.outputs.dailyDosageMg);
    assert.ok(Math.abs(r.medicinePerDose - WORKED_EXAMPLE.outputs.medicinePerDose) < 1e-6);
    assert.ok(Math.abs(r.medicinePerDay - WORKED_EXAMPLE.outputs.medicinePerDay) < 1e-6);
    assert.equal(r.medicineUnit, WORKED_EXAMPLE.outputs.medicineUnit);
    assert.equal(r.medicineLabel, WORKED_EXAMPLE.outputs.medicineLabel);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
