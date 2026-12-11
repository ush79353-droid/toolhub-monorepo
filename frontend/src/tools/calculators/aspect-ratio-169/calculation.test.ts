import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateHeightFromWidth,
  calculateWidthFromHeight,
  convertDimensionUnit,
  pairFromHeight,
  pairFromWidth,
  simplifyAspectRatio,
} from './calculation';
import { createEmptyInput, DECIMAL_RATIO } from './types';
import { evaluateAspectRatio169 } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('aspect-ratio-169-calculator', () => {
  it('1920 px → height 1080 (Full HD)', () => {
    assert.equal(calculateHeightFromWidth(1920), 1080);
    const r = pairFromWidth(1920, 'px');
    assert.equal(r.height, 1080);
    assert.equal(r.ratioLabel, '16:9');
  });

  it('1280 px → height 720 (HD)', () => {
    assert.equal(calculateHeightFromWidth(1280), 720);
  });

  it('3840 px → height 2160 (4K)', () => {
    assert.equal(calculateHeightFromWidth(3840), 2160);
  });

  it('height 900 → width 1600', () => {
    assert.equal(calculateWidthFromHeight(900), 1600);
    const r = pairFromHeight(900, 'px');
    assert.equal(r.width, 1600);
  });

  it('32 cm → height 18 cm', () => {
    const r = pairFromWidth(32, 'cm');
    assert.equal(r.height, 18);
  });

  it('height 9 in → width 16 in', () => {
    const r = pairFromHeight(9, 'in');
    assert.equal(r.width, 16);
  });

  it('320 mm → height 180 mm', () => {
    assert.equal(calculateHeightFromWidth(320), 180);
  });

  it('1.6 m → height 0.9 m', () => {
    const r = pairFromWidth(1.6, 'm');
    assert.equal(r.height, 0.9);
  });

  it('simplifies 1920:1080 to 16:9', () => {
    assert.equal(simplifyAspectRatio(1920, 1080), '16:9');
  });

  it('DECIMAL_RATIO ≈ 1.777…', () => {
    assert.ok(Math.abs(DECIMAL_RATIO - 16 / 9) < 1e-12);
  });

  it('unit conversion cm → in', () => {
    const inches = convertDimensionUnit(32, 'cm', 'in');
    assert.ok(Math.abs(inches - 32 / 2.54) < 1e-10);
  });

  it('evaluate + validation', () => {
    const ok = evaluateAspectRatio169({
      width: '1920',
      height: '',
      unit: 'px',
      lastEdited: 'width',
    });
    assert.equal(ok.result?.height, 1080);
    assert.ok(
      evaluateAspectRatio169({
        ...createEmptyInput(),
        width: '0',
        lastEdited: 'width',
      }).errors.width
    );
    assert.ok(evaluateAspectRatio169(createEmptyInput()).errors.width);
  });

  it('locks WORKED_EXAMPLE', () => {
    const example = pairFromWidth(
      WORKED_EXAMPLE.inputs.width,
      WORKED_EXAMPLE.inputs.unit,
    );
    assert.equal(example.height, WORKED_EXAMPLE.outputs.height);
    assert.equal(example.ratioLabel, WORKED_EXAMPLE.outputs.ratioLabel);
    assert.equal(
      example.simplifiedRatioLabel,
      WORKED_EXAMPLE.outputs.simplifiedRatioLabel,
    );
    assert.ok(
      Math.abs(example.decimalRatio - WORKED_EXAMPLE.outputs.decimalRatio) <
        1e-6,
    );
    assert.equal(example.widthLabel, WORKED_EXAMPLE.outputs.widthLabel);
    assert.equal(example.heightLabel, WORKED_EXAMPLE.outputs.heightLabel);
    assert.equal(example.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
  });
});
