import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  getAverageHitDie,
  generateHpResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateHp5e } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('hp-calculator-5e', () => {
  it('average hit die table', () => {
    assert.equal(getAverageHitDie(6), 4);
    assert.equal(getAverageHitDie(8), 5);
    assert.equal(getAverageHitDie(10), 6);
    assert.equal(getAverageHitDie(12), 7);
  });

  it('level 1 barbarian CON+2 → 14', () => {
    const r = generateHpResult({
      multiclass: false,
      classId: 'barbarian',
      level: 1,
      multiclassRows: [],
      conMod: 2,
      hillDwarf: false,
      tough: false,
      additionalHp: 0,
      method: 'average',
      manualRolls: [],
    });
    assert.equal(r.maxHp, 14);
  });

  it('level 5 wizard CON+2 → 32 (CON every level)', () => {
    const r = generateHpResult({
      multiclass: false,
      classId: 'wizard',
      level: 5,
      multiclassRows: [],
      conMod: 2,
      hillDwarf: false,
      tough: false,
      additionalHp: 0,
      method: 'average',
      manualRolls: [],
    });
    // 6+2 + 4*(4+2) = 32
    assert.equal(r.maxHp, 32);
  });

  it('level 5 hill dwarf barbarian + Tough CON+2 → 65', () => {
    const r = generateHpResult({
      multiclass: false,
      classId: 'barbarian',
      level: 5,
      multiclassRows: [],
      conMod: 2,
      hillDwarf: true,
      tough: true,
      additionalHp: 0,
      method: 'average',
      manualRolls: [],
    });
    // 12+2 + 4*(7+2) + 5 + 10 = 65
    assert.equal(r.maxHp, 65);
  });

  it('multiclass fighter 3 / rogue 2 hit dice pool', () => {
    const r = generateHpResult({
      multiclass: true,
      classId: 'fighter',
      level: 5,
      multiclassRows: [
        { classId: 'fighter', levels: '3' },
        { classId: 'rogue', levels: '2' },
      ],
      conMod: 0,
      hillDwarf: false,
      tough: false,
      additionalHp: 0,
      method: 'average',
      manualRolls: [],
    });
    assert.equal(r.hitDiceSummary, '3d10 Fighter · 2d8 Rogue');
    // 10 + 2*6 + 2*5 = 10+12+10 = 32
    assert.equal(r.maxHp, 32);
  });

  it('manual rolls validated', () => {
    const { result, errors } = evaluateHp5e({
      ...createEmptyInput(),
      classId: 'wizard',
      level: '3',
      method: 'manual',
      manualRolls: ['4', '3'],
      conMod: '1',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    // 6+1 + (4+1) + (3+1) = 16
    assert.equal(result!.maxHp, 16);
  });

  it('rejects multiclass sum mismatch', () => {
    const { errors } = evaluateHp5e({
      ...createEmptyInput(),
      multiclass: true,
      level: '5',
      multiclassRows: [
        { classId: 'fighter', levels: '2' },
        { classId: 'rogue', levels: '1' },
      ],
    });
    assert.ok(errors.multiclass);
  });

  it('default artificer level 1 CON 0 → 8', () => {
    const { result, errors } = evaluateHp5e(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.maxHp, 8);
    assert.equal(result!.hitDiceSummary, '1d8 Artificer');
  });
});

{
  const r = generateHpResult({
    multiclass: WORKED_EXAMPLE.inputs.multiclass,
    classId: WORKED_EXAMPLE.inputs.classId,
    level: WORKED_EXAMPLE.inputs.level,
    multiclassRows: [...WORKED_EXAMPLE.inputs.multiclassRows],
    conMod: WORKED_EXAMPLE.inputs.conMod,
    hillDwarf: WORKED_EXAMPLE.inputs.hillDwarf,
    tough: WORKED_EXAMPLE.inputs.tough,
    additionalHp: WORKED_EXAMPLE.inputs.additionalHp,
    method: WORKED_EXAMPLE.inputs.method,
    manualRolls: [...WORKED_EXAMPLE.inputs.manualRolls],
  });
  assert.equal(r.maxHp, WORKED_EXAMPLE.outputs.maxHp);
  assert.equal(r.level, WORKED_EXAMPLE.outputs.level);
  assert.equal(r.conMod, WORKED_EXAMPLE.outputs.conMod);
  assert.equal(r.method, WORKED_EXAMPLE.outputs.method);
  assert.equal(r.breakdown.firstLevelHp, WORKED_EXAMPLE.outputs.firstLevelHp);
  assert.equal(r.breakdown.subsequentHp, WORKED_EXAMPLE.outputs.subsequentHp);
  assert.equal(
    r.breakdown.constitutionTotal,
    WORKED_EXAMPLE.outputs.constitutionTotal,
  );
  assert.equal(
    r.breakdown.hillDwarfTotal,
    WORKED_EXAMPLE.outputs.hillDwarfTotal,
  );
  assert.equal(r.breakdown.toughTotal, WORKED_EXAMPLE.outputs.toughTotal);
  assert.equal(
    r.breakdown.additionalTotal,
    WORKED_EXAMPLE.outputs.additionalTotal,
  );
  assert.equal(r.hitDiceSummary, WORKED_EXAMPLE.outputs.hitDiceSummary);
}
