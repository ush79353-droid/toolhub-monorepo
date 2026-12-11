import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  CHEWABLE_MG,
  LIQUID_MG_PER_ML,
  MG_PER_KG,
  TABLET_MG,
  calculateBenadrylDosageCats,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('benadryl-dosage-cats', () => {
  it('10 lb ≈ 4.53592 kg → 10 mg dose (1 mg/lb)', () => {
    const weightKg = 10 / 2.2046226218;
    const r = calculateBenadrylDosageCats({ weightKg });
    assert.ok(Math.abs(r.doseMg - 10) < 0.01);
    assert.ok(Math.abs(r.liquidMl - 10 / LIQUID_MG_PER_ML) < 0.02);
    assert.ok(Math.abs(r.tablets25mg - 10 / TABLET_MG) < 1e-3);
    assert.ok(Math.abs(r.chewables12_5mg - 10 / CHEWABLE_MG) < 1e-3);
  });

  it('Omni FAQ: 7 lb → 7 mg', () => {
    const weightKg = 7 / 2.2046226218;
    const r = calculateBenadrylDosageCats({ weightKg });
    assert.ok(Math.abs(r.doseMg - 7) < 0.01);
  });

  it('rejects non-positive weight', () => {
    assert.throws(() => calculateBenadrylDosageCats({ weightKg: 0 }));
  });

  it('uses pictured 12.4 mg/5 mL liquid strength', () => {
    assert.ok(Math.abs(LIQUID_MG_PER_ML - 12.4 / 5) < 1e-12);
    assert.ok(Math.abs(MG_PER_KG - 2.2046226218) < 1e-12);
    assert.equal(CHEWABLE_MG, 12.5);
  });

  it('locks WORKED_EXAMPLE to calculation.ts', () => {
    const worked = calculateBenadrylDosageCats({
      weightKg: WORKED_EXAMPLE.inputs.weightKg,
    });
    assert.ok(Math.abs(worked.doseMg - WORKED_EXAMPLE.outputs.doseMg) < 1e-6);
    assert.ok(Math.abs(worked.liquidMl - WORKED_EXAMPLE.outputs.liquidMl) < 1e-6);
    assert.ok(
      Math.abs(worked.tablets25mg - WORKED_EXAMPLE.outputs.tablets25mg) < 1e-6,
    );
    assert.ok(
      Math.abs(worked.chewables12_5mg - WORKED_EXAMPLE.outputs.chewables12_5mg) <
        1e-6,
    );
  });
});
