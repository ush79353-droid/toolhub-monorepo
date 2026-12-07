import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  CHEWABLE_MG,
  LIQUID_MG_PER_ML,
  MG_PER_KG,
  TABLET_MG,
  calculateBenadrylDosageDogs,
} from './calculation';

describe('benadryl-dosage-dogs', () => {
  it('10 kg → 22 mg; 8.8 mL; 0.88×25 mg; 1.76×12.5 mg', () => {
    const r = calculateBenadrylDosageDogs({ weightKg: 10 });
    assert.ok(Math.abs(r.doseMg - 10 * MG_PER_KG) < 1e-9);
    assert.ok(Math.abs(r.liquidMl - 22 / LIQUID_MG_PER_ML) < 1e-6);
    assert.ok(Math.abs(r.tablets25mg - 22 / TABLET_MG) < 1e-6);
    assert.ok(Math.abs(r.chewables12_5mg - 22 / CHEWABLE_MG) < 1e-6);
  });

  it('50 lb dog FAQ via kg: 22.6796 kg → ≈50 mg / 20 mL / 2 tabs / 4 chewables', () => {
    const kg = 50 / 2.2046226218;
    const r = calculateBenadrylDosageDogs({ weightKg: kg });
    assert.ok(Math.abs(r.doseMg - 50) < 0.05);
    assert.ok(Math.abs(r.liquidMl - 20) < 0.05);
    assert.ok(Math.abs(r.tablets25mg - 2) < 0.01);
    assert.ok(Math.abs(r.chewables12_5mg - 4) < 0.01);
  });
});
