import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  CHEWABLE_MG,
  LIQUID_MG_PER_ML,
  MG_PER_KG,
  TABLET_MG,
  calculateBenadrylDosageDogs,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('benadryl-dosage-dogs', () => {
  it('10 kg → 22 mg; 8.8 mL; 0.88×25 mg; 1.76×12.5 mg', () => {
    const r = calculateBenadrylDosageDogs({ weightKg: 10 });
    assert.ok(Math.abs(r.doseMg - 10 * MG_PER_KG) < 1e-9);
    assert.ok(Math.abs(r.liquidMl - 22 / LIQUID_MG_PER_ML) < 1e-6);
    assert.ok(Math.abs(r.tablets25mg - 22 / TABLET_MG) < 1e-6);
    assert.ok(Math.abs(r.chewables12_5mg - 22 / CHEWABLE_MG) < 1e-6);
  });

  it('Omni 50 mg FAQ amounts: weight=50/2.2 kg → 50 mg / 20 mL / 2 tabs / 4 chewables', () => {
    const r = calculateBenadrylDosageDogs({ weightKg: 50 / MG_PER_KG });
    assert.ok(Math.abs(r.doseMg - 50) < 1e-6);
    assert.ok(Math.abs(r.liquidMl - 20) < 1e-6);
    assert.ok(Math.abs(r.tablets25mg - 2) < 1e-6);
    assert.ok(Math.abs(r.chewables12_5mg - 4) < 1e-6);
  });

  it('locks WORKED_EXAMPLE to calculation.ts', () => {
    const worked = calculateBenadrylDosageDogs({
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
