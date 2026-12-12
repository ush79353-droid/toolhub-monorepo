import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateMissingHeight,
  calculateMissingWidth,
  calculatePixelAspectRatio,
  compareAspectRatios,
  simplifyAspectRatio,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluatePixelAspectRatio } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('pixel-aspect-ratio-calculator', () => {
  it('1920×1080 → 16:9', () => {
    assert.equal(simplifyAspectRatio(1920, 1080), '16:9');
    assert.ok(compareAspectRatios(1920, 1080, 16, 9));
  });

  it('1280×720 → 16:9', () => {
    assert.equal(simplifyAspectRatio(1280, 720), '16:9');
  });

  it('1080×1080 → 1:1', () => {
    assert.equal(simplifyAspectRatio(1080, 1080), '1:1');
  });

  it('1024×768 → 4:3', () => {
    assert.equal(simplifyAspectRatio(1024, 768), '4:3');
  });

  it('1500×1000 → 3:2', () => {
    assert.equal(simplifyAspectRatio(1500, 1000), '3:2');
  });

  it('1080×1350 → 4:5', () => {
    assert.equal(simplifyAspectRatio(1080, 1350), '4:5');
  });

  it('1080×1920 → 9:16', () => {
    assert.equal(simplifyAspectRatio(1080, 1920), '9:16');
  });

  it('missing width from height 1080 @ 16:9 = 1920', () => {
    assert.equal(calculateMissingWidth(1080, 16, 9), 1920);
  });

  it('missing height from width 1920 @ 16:9 = 1080', () => {
    assert.equal(calculateMissingHeight(1920, 16, 9), 1080);
  });

  it('evaluate width path with 16:9 preset', () => {
    const { errors, result } = evaluatePixelAspectRatio({
      ...createEmptyInput(),
      width: '1920',
      lastEdited: 'width',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.heightPx, 1080);
    assert.equal(result!.widthPx, 1920);
    assert.equal(result!.simplifiedRatioLabel, '16:9');
    assert.ok(result!.matchesSelected);
  });

  it('evaluate height path with 16:9 preset', () => {
    const { result } = evaluatePixelAspectRatio({
      ...createEmptyInput(),
      height: '1080',
      lastEdited: 'height',
    });
    assert.ok(result);
    assert.equal(result!.widthPx, 1920);
    assert.equal(result!.simplifiedRatioLabel, '16:9');
  });

  it('custom ratio 5:3', () => {
    const { result } = evaluatePixelAspectRatio({
      ...createEmptyInput(),
      presetId: 'custom',
      customRatioWidth: '5',
      customRatioHeight: '3',
      height: '900',
      lastEdited: 'height',
    });
    assert.ok(result);
    assert.equal(result!.widthPx, 1500);
    assert.equal(result!.simplifiedRatioLabel, '5:3');
  });

  it('portrait 9:16 from width 1080', () => {
    const { result } = evaluatePixelAspectRatio({
      ...createEmptyInput(),
      presetId: '9-16',
      width: '1080',
      lastEdited: 'width',
    });
    assert.ok(result);
    assert.equal(result!.heightPx, 1920);
    assert.equal(result!.simplifiedRatioLabel, '9:16');
  });

  it('rounding exposes drift when exact integer match is impossible', () => {
    const result = calculatePixelAspectRatio({
      presetId: '16-9',
      ratioWidth: 16,
      ratioHeight: 9,
      width: 100,
      height: 1,
      lastEdited: 'width',
    });
    assert.equal(result.heightPx, 56); // round(100 * 9 / 16) = 56.25 → 56
    assert.equal(result.wasRounded, true);
    assert.equal(result.matchesSelected, false);
    assert.equal(result.simplifiedRatioLabel, '25:14');
  });

  it('validation rejects zero / blank / fractional pixels', () => {
    assert.ok(
      evaluatePixelAspectRatio({
        ...createEmptyInput(),
        width: '0',
        lastEdited: 'width',
      }).errors.width
    );
    assert.ok(evaluatePixelAspectRatio(createEmptyInput()).errors.width);
    assert.ok(
      evaluatePixelAspectRatio({
        ...createEmptyInput(),
        width: '1920.5',
        lastEdited: 'width',
      }).errors.width
    );
    assert.ok(
      evaluatePixelAspectRatio({
        ...createEmptyInput(),
        width: '-10',
        lastEdited: 'width',
      }).errors.width
    );
  });

  it('rejects invalid custom ratio', () => {
    const { errors } = evaluatePixelAspectRatio({
      ...createEmptyInput(),
      presetId: 'custom',
      customRatioWidth: '0',
      customRatioHeight: '9',
      width: '100',
      lastEdited: 'width',
    });
    assert.ok(errors.customRatioWidth);
  });
});

{
  const example = calculatePixelAspectRatio({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.widthPx, WORKED_EXAMPLE.outputs.widthPx);
  assert.equal(example.heightPx, WORKED_EXAMPLE.outputs.heightPx);
  assert.equal(
    example.simplifiedRatioLabel,
    WORKED_EXAMPLE.outputs.simplifiedRatioLabel,
  );
  assert.ok(
    Math.abs(example.decimalRatio - WORKED_EXAMPLE.outputs.decimalRatio) < 1e-6,
  );
  assert.equal(example.matchesSelected, WORKED_EXAMPLE.outputs.matchesSelected);
  assert.equal(example.wasRounded, WORKED_EXAMPLE.outputs.wasRounded);
  assert.equal(example.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
}
