import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateMissingHeight,
  calculateScreenRatioFromDimensions,
  findClosestStandard,
  simplifyAspectRatio,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateScreenRatio } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('screen-ratio-calculator', () => {
  it('1920×1080 → 16:9', () => {
    assert.equal(simplifyAspectRatio(1920, 1080), '16:9');
  });

  it('1280×720 → 16:9', () => {
    assert.equal(simplifyAspectRatio(1280, 720), '16:9');
  });

  it('1024×768 → 4:3', () => {
    assert.equal(simplifyAspectRatio(1024, 768), '4:3');
  });

  it('2560×1600 → 16:10 (8:5)', () => {
    assert.equal(simplifyAspectRatio(2560, 1600), '8:5');
  });

  it('1000×1000 → 1:1', () => {
    assert.equal(simplifyAspectRatio(1000, 1000), '1:1');
  });

  it('2560×1080 → 64:27 (not exact 21:9)', () => {
    assert.equal(simplifyAspectRatio(2560, 1080), '64:27');
    const closest = findClosestStandard(2560, 1080);
    assert.ok(closest);
    assert.equal(closest!.standard.label, '21:9');
    assert.equal(closest!.exact, false);
  });

  it('3840×1080 → 32:9', () => {
    assert.equal(simplifyAspectRatio(3840, 1080), '32:9');
  });

  it('measure mode keeps both dimensions', () => {
    const { errors, result } = evaluateScreenRatio({
      ...createEmptyInput(),
      width: '2560',
      height: '1080',
      lastEdited: 'width',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.simplifiedRatioLabel, '64:27');
    assert.equal(result!.width, 2560);
    assert.equal(result!.height, 1080);
    assert.ok(result!.closestStandardLabel?.includes('21:9'));
    assert.equal(result!.closestExact, false);
  });

  it('preset fill: 1920 width @ HD 16:9 → height 1080', () => {
    const { result } = evaluateScreenRatio({
      ...createEmptyInput(),
      width: '1920',
      lastEdited: 'width',
    });
    assert.ok(result);
    assert.equal(result!.height, 1080);
    assert.equal(result!.simplifiedRatioLabel, '16:9');
    assert.ok(result!.matchesSelected);
  });

  it('missing height helper', () => {
    assert.equal(calculateMissingHeight(1920, 16, 9), 1080);
  });

  it('rejects zero / blank', () => {
    assert.ok(
      evaluateScreenRatio({
        ...createEmptyInput(),
        width: '0',
        lastEdited: 'width',
      }).errors.width
    );
    assert.ok(evaluateScreenRatio(createEmptyInput()).errors.width);
  });

  it('locks WORKED_EXAMPLE', () => {
    const actual = calculateScreenRatioFromDimensions(WORKED_EXAMPLE.inputs);
    assert.equal(actual.simplifiedRatioLabel, WORKED_EXAMPLE.outputs.simplifiedRatioLabel);
    assert.ok(
      Math.abs(actual.decimalRatio - WORKED_EXAMPLE.outputs.decimalRatio) < 1e-6
    );
    assert.equal(actual.decimalRatioLabel, WORKED_EXAMPLE.outputs.decimalRatioLabel);
    assert.equal(actual.width, WORKED_EXAMPLE.outputs.width);
    assert.equal(actual.height, WORKED_EXAMPLE.outputs.height);
    assert.equal(actual.matchesSelected, WORKED_EXAMPLE.outputs.matchesSelected);
    assert.equal(
      actual.closestStandardLabel,
      WORKED_EXAMPLE.outputs.closestStandardLabel
    );
    assert.equal(actual.closestExact, WORKED_EXAMPLE.outputs.closestExact);
    assert.equal(actual.classification, WORKED_EXAMPLE.outputs.classification);
    assert.equal(actual.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
    assert.equal(actual.modelNote, WORKED_EXAMPLE.outputs.modelNote);
    assert.equal(actual.disclaimer, WORKED_EXAMPLE.outputs.disclaimer);
  });
});
