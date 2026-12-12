import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateMissingHeight,
  calculateMissingWidth,
  calculatePortraitAspectRatio,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluatePortraitAspectRatio } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('portrait-aspect-ratio-calculator', () => {
  it('9:16 width 1080 → height 1920', () => {
    assert.equal(calculateMissingHeight(1080, 9, 16), 1920);
    const r = calculatePortraitAspectRatio({
      presetId: '9-16',
      ratioWidth: 9,
      ratioHeight: 16,
      width: 1080,
      height: 1,
      unit: 'px',
      lastEdited: 'width',
    });
    assert.equal(r.height, 1920);
    assert.equal(r.width, 1080);
  });

  it('9:16 height 1920 → width 1080', () => {
    assert.equal(calculateMissingWidth(1920, 9, 16), 1080);
  });

  it('2:3 width 1000 → height 1500', () => {
    assert.equal(calculateMissingHeight(1000, 2, 3), 1500);
  });

  it('2:3 height 1500 → width 1000', () => {
    assert.equal(calculateMissingWidth(1500, 2, 3), 1000);
  });

  it('4:5 width 1080 → height 1350', () => {
    assert.equal(calculateMissingHeight(1080, 4, 5), 1350);
  });

  it('4:5 height 1350 → width 1080', () => {
    assert.equal(calculateMissingWidth(1350, 4, 5), 1080);
  });

  it('3:2 width 1200 → height 800', () => {
    assert.equal(calculateMissingHeight(1200, 3, 2), 800);
  });

  it('evaluate 9:16 default preset from width', () => {
    const { errors, result } = evaluatePortraitAspectRatio({
      ...createEmptyInput(),
      width: '1080',
      lastEdited: 'width',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.height, 1920);
    assert.equal(result!.ratioLabel, '9:16');
  });

  it('custom 7:10', () => {
    const { result } = evaluatePortraitAspectRatio({
      ...createEmptyInput(),
      presetId: 'custom',
      customRatioWidth: '7',
      customRatioHeight: '10',
      width: '700',
      lastEdited: 'width',
    });
    assert.ok(result);
    assert.equal(result!.height, 1000);
  });

  it('rejects zero / blank / negative', () => {
    assert.ok(
      evaluatePortraitAspectRatio({
        ...createEmptyInput(),
        width: '0',
        lastEdited: 'width',
      }).errors.width
    );
    assert.ok(evaluatePortraitAspectRatio(createEmptyInput()).errors.width);
    assert.ok(
      evaluatePortraitAspectRatio({
        ...createEmptyInput(),
        width: '-10',
        lastEdited: 'width',
      }).errors.width
    );
  });
});

{
  const example = calculatePortraitAspectRatio({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.width, WORKED_EXAMPLE.outputs.width);
  assert.equal(example.height, WORKED_EXAMPLE.outputs.height);
  assert.equal(example.ratioLabel, WORKED_EXAMPLE.outputs.ratioLabel);
  assert.equal(
    example.simplifiedRatioLabel,
    WORKED_EXAMPLE.outputs.simplifiedRatioLabel
  );
  assert.ok(
    Math.abs(example.decimalRatio - WORKED_EXAMPLE.outputs.decimalRatio) < 1e-6
  );
  assert.equal(example.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
}

console.log('portrait-aspect-ratio/calculation.test.ts: ok');
