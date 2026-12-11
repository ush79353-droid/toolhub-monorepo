import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCircleBlockCount,
  generateFilledCircle,
  generateMinecraftCircle,
  generateOutlinedCircle,
  isSymmetric,
} from './calculation';
import { evaluateMinecraftCircle } from './validation';
import { createEmptyInput, MAX_DIAMETER } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('filled and outlined circles', () => {
  it('diameter 1 is a single block', () => {
    const filled = generateFilledCircle(1);
    assert.equal(filled.length, 1);
    assert.equal(filled[0]![0], true);
    assert.equal(calculateCircleBlockCount(filled), 1);
  });

  it('diameter 2 filled is 4 blocks', () => {
    assert.equal(calculateCircleBlockCount(generateFilledCircle(2)), 4);
  });

  it('default 10×1 is symmetric with matching count', () => {
    const r = generateMinecraftCircle(10, 1);
    assert.equal(r.width, 10);
    assert.equal(r.height, 10);
    assert.ok(isSymmetric(r.ringMask));
    assert.equal(r.blockCount, calculateCircleBlockCount(r.ringMask));
    assert.equal(r.patternText.split('\n').length, 10);
  });

  it('thickness 2 uses more or equal blocks than thickness 1', () => {
    const t1 = generateMinecraftCircle(10, 1).blockCount;
    const t2 = generateMinecraftCircle(10, 2).blockCount;
    assert.ok(t2 >= t1);
  });

  it('full thickness solid equals filled disk', () => {
    const d = 8;
    const solid = generateOutlinedCircle(d, Math.ceil(d / 2));
    const filled = generateFilledCircle(d);
    assert.deepEqual(solid, filled);
  });

  it('odd and even diameters are symmetric', () => {
    for (const d of [5, 7, 8, 9, 11, 16]) {
      const mask = generateOutlinedCircle(d, 1);
      assert.ok(isSymmetric(mask), `not symmetric for d=${d}`);
      assert.equal(mask.length, d);
      assert.equal(mask[0]!.length, d);
    }
  });

  it('block count equals # characters in pattern', () => {
    const r = generateMinecraftCircle(12, 2);
    const hashes = (r.patternText.match(/#/g) ?? []).length;
    assert.equal(hashes, r.blockCount);
  });
});

describe('validation', () => {
  it('defaults evaluate diameter 10 thickness 1', () => {
    const { result, errors } = evaluateMinecraftCircle(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.diameter, 10);
    assert.equal(result?.thickness, 1);
    assert.ok((result?.blockCount ?? 0) > 0);
  });

  it('rejects empty diameter', () => {
    const input = createEmptyInput();
    input.diameter = '';
    const { result, errors } = evaluateMinecraftCircle(input);
    assert.equal(result, null);
    assert.ok(errors.diameter);
  });

  it('rejects thickness over radius', () => {
    const input = createEmptyInput();
    input.diameter = '10';
    input.thickness = '6';
    const { result, errors } = evaluateMinecraftCircle(input);
    assert.equal(result, null);
    assert.ok(errors.thickness);
  });

  it('rejects diameter above max', () => {
    const input = createEmptyInput();
    input.diameter = String(MAX_DIAMETER + 1);
    const { result, errors } = evaluateMinecraftCircle(input);
    assert.equal(result, null);
    assert.ok(errors.diameter);
  });

  it('rejects decimals and negatives', () => {
    const a = createEmptyInput();
    a.diameter = '10.5';
    assert.ok(evaluateMinecraftCircle(a).errors.diameter);
    const b = createEmptyInput();
    b.thickness = '-1';
    assert.ok(evaluateMinecraftCircle(b).errors.thickness);
  });
});

{
  const example = generateMinecraftCircle(
    WORKED_EXAMPLE.inputs.diameter,
    WORKED_EXAMPLE.inputs.thickness
  );
  assert.equal(example.width, WORKED_EXAMPLE.outputs.width);
  assert.equal(example.height, WORKED_EXAMPLE.outputs.height);
  assert.equal(example.blockCount, WORKED_EXAMPLE.outputs.blockCount);
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}
