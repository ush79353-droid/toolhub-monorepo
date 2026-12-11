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
import { evaluateAspectRatio43 } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('aspect-ratio-43-calculator', () => {
  it('1600 px → height 1200', () => {
    assert.equal(calculateHeightFromWidth(1600), 1200);
    const r = pairFromWidth(1600, 'px');
    assert.equal(r.height, 1200);
    assert.equal(r.ratioLabel, '4:3');
  });

  it('1024 px → height 768', () => {
    assert.equal(calculateHeightFromWidth(1024), 768);
  });

  it('800 px → height 600', () => {
    assert.equal(calculateHeightFromWidth(800), 600);
  });

  it('height 900 → width 1200', () => {
    assert.equal(calculateWidthFromHeight(900), 1200);
    const r = pairFromHeight(900, 'px');
    assert.equal(r.width, 1200);
  });

  it('40 cm → height 30 cm', () => {
    const r = pairFromWidth(40, 'cm');
    assert.equal(r.height, 30);
  });

  it('height 9 in → width 12 in', () => {
    const r = pairFromHeight(9, 'in');
    assert.equal(r.width, 12);
  });

  it('400 mm → height 300 mm', () => {
    assert.equal(calculateHeightFromWidth(400), 300);
  });

  it('2 m → height 1.5 m', () => {
    const r = pairFromWidth(2, 'm');
    assert.equal(r.height, 1.5);
  });

  it('simplifies 1600:1200 to 4:3', () => {
    assert.equal(simplifyAspectRatio(1600, 1200), '4:3');
  });

  it('DECIMAL_RATIO ≈ 1.333…', () => {
    assert.ok(Math.abs(DECIMAL_RATIO - 4 / 3) < 1e-12);
  });

  it('unit conversion cm → in', () => {
    const inches = convertDimensionUnit(40, 'cm', 'in');
    assert.ok(Math.abs(inches - 40 / 2.54) < 1e-10);
  });

  it('evaluate + validation', () => {
    const ok = evaluateAspectRatio43({
      width: '1600',
      height: '',
      unit: 'px',
      lastEdited: 'width',
    });
    assert.equal(ok.result?.height, 1200);
    assert.ok(
      evaluateAspectRatio43({
        ...createEmptyInput(),
        width: '0',
        lastEdited: 'width',
      }).errors.width
    );
    assert.ok(evaluateAspectRatio43(createEmptyInput()).errors.width);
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
