import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateMaxPyramidHeight,
  calculateNthLayerBlocks,
  calculatePyramidBlocks,
  calculatePyramidFromInventory,
  calculatePyramidLayerDimensions,
  generatePyramidResult,
} from './calculation';
import { evaluatePyramidBlock } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('total blocks', () => {
  const cases: Array<[number, number, number]> = [
    [1, 1, 1],
    [3, 2, 10],
    [5, 3, 35],
    [7, 4, 84],
    [9, 5, 165],
    [11, 6, 286],
  ];
  for (const [b, h, n] of cases) {
    it(`${b} base × ${h} → ${n}`, () => {
      assert.equal(calculatePyramidBlocks(b, h), n);
      assert.equal(calculateMaxPyramidHeight(b), h);
    });
  }
});

describe('nth layer base 9', () => {
  const cases: Array<[number, number, number]> = [
    [1, 9, 81],
    [2, 7, 49],
    [3, 5, 25],
    [4, 3, 9],
    [5, 1, 1],
  ];
  for (const [n, side, blocks] of cases) {
    it(`tier ${n} → ${side}²=${blocks}`, () => {
      assert.equal(calculatePyramidLayerDimensions(9, n), side);
      assert.equal(calculateNthLayerBlocks(side), blocks);
    });
  }
});

describe('inventory', () => {
  it('200 blocks recommends at least 9×9 pointed (165)', () => {
    const rec = calculatePyramidFromInventory(200);
    assert.ok(rec);
    assert.ok(rec!.blocks <= 200);
    assert.equal(calculatePyramidBlocks(9, 5), 165);
    assert.ok(rec!.base >= 9);
  });

  it('1 block → 1×1', () => {
    const rec = calculatePyramidFromInventory(1);
    assert.deepEqual(rec, { base: 1, height: 1, blocks: 1 });
  });
});

describe('validation', () => {
  it('defaults 9×5 → 165, tier 3 → 25', () => {
    const { result, errors } = evaluatePyramidBlock(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.totalBlocks, 165);
    assert.equal(result?.nthBlocks, 25);
  });

  it('rejects height too tall for base', () => {
    const input = createEmptyInput();
    input.baseSide = '5';
    input.height = '4';
    const { result, errors } = evaluatePyramidBlock(input);
    assert.equal(result, null);
    assert.ok(errors.form);
  });

  it('generatePyramidResult rejects bad geometry', () => {
    const r = generatePyramidResult({
      baseSide: 3,
      height: 3,
      nthTier: null,
      inventory: null,
    });
    assert.ok('error' in r);
  });
});

{
  const example = generatePyramidResult({
    baseSide: WORKED_EXAMPLE.inputs.baseSide,
    height: WORKED_EXAMPLE.inputs.height,
    nthTier: WORKED_EXAMPLE.inputs.nthTier,
    inventory: WORKED_EXAMPLE.inputs.inventory,
  });
  assert.ok(!('error' in example));
  if (!('error' in example)) {
    assert.equal(example.totalBlocks, WORKED_EXAMPLE.outputs.totalBlocks);
    assert.equal(example.nthSide, WORKED_EXAMPLE.outputs.nthSide);
    assert.equal(example.nthBlocks, WORKED_EXAMPLE.outputs.nthBlocks);
    assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
  }
}

console.log('pyramid-block calculation.test.ts: ok');
