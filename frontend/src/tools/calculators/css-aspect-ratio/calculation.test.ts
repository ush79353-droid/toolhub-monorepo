import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateMissingHeight,
  calculateMissingWidth,
  compareAspectRatios,
  simplifyAspectRatio,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateCssAspectRatio } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('css-aspect-ratio-calculator', () => {
  it('1920×1080 → 16:9', () => {
    assert.equal(simplifyAspectRatio(1920, 1080), '16:9');
    assert.ok(compareAspectRatios(1920, 1080, 16, 9));
  });

  it('3840×2160 → 16:9', () => {
    assert.equal(simplifyAspectRatio(3840, 2160), '16:9');
  });

  it('1600×1200 → 4:3', () => {
    assert.equal(simplifyAspectRatio(1600, 1200), '4:3');
  });

  it('1000×1000 → 1:1', () => {
    assert.equal(simplifyAspectRatio(1000, 1000), '1:1');
  });

  it('missing width from height 1080 @ 16:9 = 1920', () => {
    assert.equal(calculateMissingWidth(1080, 16, 9), 1920);
  });

  it('missing height from width 1920 @ 16:9 = 1080', () => {
    assert.equal(calculateMissingHeight(1920, 16, 9), 1080);
  });

  it('1920×1200 matches 16:10 (simplifies to 8:5)', () => {
    assert.ok(compareAspectRatios(1920, 1200, 16, 10));
    assert.equal(simplifyAspectRatio(1920, 1200), '8:5');
  });

  it('1500×1000 → 3:2', () => {
    assert.equal(simplifyAspectRatio(1500, 1000), '3:2');
  });

  it('evaluate width path with HD preset', () => {
    const { errors, result } = evaluateCssAspectRatio({
      ...createEmptyInput(),
      width: '1920',
      lastEdited: 'width',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.height, 1080);
    assert.equal(result!.ratioLabel, '16:9');
    assert.ok(result!.cssSnippet.includes('16 / 9'));
  });

  it('custom ratio 3:2', () => {
    const { result } = evaluateCssAspectRatio({
      ...createEmptyInput(),
      presetId: 'custom',
      customRatioWidth: '3',
      customRatioHeight: '2',
      width: '1500',
      lastEdited: 'width',
    });
    assert.ok(result);
    assert.equal(result!.height, 1000);
  });

  it('validation rejects zero / blank', () => {
    assert.ok(
      evaluateCssAspectRatio({
        ...createEmptyInput(),
        width: '0',
        lastEdited: 'width',
      }).errors.width
    );
    assert.ok(
      evaluateCssAspectRatio(createEmptyInput()).errors.width
    );
  });

  it('worked example matches engine', () => {
    const we = WORKED_EXAMPLE;
    assert.equal(
      simplifyAspectRatio(we.inputs.width, we.inputs.height),
      we.outputs.simplifiedRatio,
    );
  });
});
