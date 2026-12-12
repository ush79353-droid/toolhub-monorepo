import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateWaterSolubleFertilizer } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateWaterSolubleFertilizer', () => {
  it('20-20-20 NPK elemental sum ≈ 45.33%', () => {
    const r = calculateWaterSolubleFertilizer(createDefaultInput());
    assert.equal(r.elementalN, 20);
    assert.ok(Math.abs(r.elementalP - 8.728) < 0.01);
    assert.ok(Math.abs(r.elementalK - 16.603) < 0.01);
    assert.equal(r.elementalSum, 45.33);
    assert.equal(r.impossibleComposition, false);
  });

  it('N rate: 100 ppm at 20% N → 500 mg/L; 2 L → 1 g', () => {
    const r = calculateWaterSolubleFertilizer({
      ...createDefaultInput(),
      desiredElement: 'N',
      targetPpm: '100',
      volumeL: '2',
    });
    assert.equal(r.fertilizerRateMgPerL, 500);
    assert.equal(r.fertilizerWeightG, 1);
  });

  it('flags impossible elemental sum > 100', () => {
    const r = calculateWaterSolubleFertilizer({
      ...createDefaultInput(),
      labelType: 'elemental',
      labelN: '50',
      labelP: '40',
      labelK: '20',
    });
    assert.equal(r.elementalSum, 110);
    assert.equal(r.impossibleComposition, true);
  });

  it('locks WORKED_EXAMPLE', () => {
    const r = calculateWaterSolubleFertilizer({
      ...createDefaultInput(),
      ...WORKED_EXAMPLE.inputs,
    });
    assert.equal(r.fertilizerRateMgPerL, WORKED_EXAMPLE.outputs.fertilizerRateMgPerL);
    assert.equal(r.fertilizerWeightG, WORKED_EXAMPLE.outputs.fertilizerWeightG);
    assert.equal(r.elementalSum, WORKED_EXAMPLE.outputs.elementalSum);
  });
});
