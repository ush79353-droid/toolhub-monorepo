import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateHeightFromWidth,
  calculateWidthFromHeight,
  convertDimensionUnit,
  formatDimension,
  gcd,
  pairFromHeight,
  pairFromWidth,
  simplifyAspectRatio,
} from './calculation';
import { createEmptyInput, DECIMAL_RATIO } from './types';
import { evaluateAspectRatio1610 } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('aspect-ratio-1610-calculator', () => {
  it('1920 px → height 1200', () => {
    assert.equal(calculateHeightFromWidth(1920), 1200);
    const r = pairFromWidth(1920, 'px');
    assert.equal(r.height, 1200);
    assert.equal(r.ratioLabel, '16:10');
  });

  it('1600 px → height 1000', () => {
    assert.equal(calculateHeightFromWidth(1600), 1000);
  });

  it('height 900 → width 1440', () => {
    assert.equal(calculateWidthFromHeight(900), 1440);
    const r = pairFromHeight(900, 'px');
    assert.equal(r.width, 1440);
  });

  it('40 cm → height 25 cm', () => {
    const r = pairFromWidth(40, 'cm');
    assert.equal(r.height, 25);
  });

  it('height 10 in → width 16 in', () => {
    const r = pairFromHeight(10, 'in');
    assert.equal(r.width, 16);
  });

  it('320 mm → height 200 mm', () => {
    assert.equal(calculateHeightFromWidth(320), 200);
  });

  it('1.6 m → height 1 m', () => {
    const r = pairFromWidth(1.6, 'm');
    assert.equal(r.height, 1);
  });

  it('40 cm converts to ≈15.7480 in', () => {
    const inches = convertDimensionUnit(40, 'cm', 'in');
    assert.ok(Math.abs(inches - 40 / 2.54) < 1e-10);
    assert.equal(formatDimension(inches).slice(0, 7), '15.748');
  });

  it('simplifies 1600:1000 toward 8:5 family', () => {
    assert.equal(simplifyAspectRatio(1600, 1000), '8:5');
    assert.equal(gcd(16, 10), 2);
  });

  it('DECIMAL_RATIO is 1.6', () => {
    assert.equal(DECIMAL_RATIO, 1.6);
  });

  it('evaluate width path', () => {
    const { errors, result } = evaluateAspectRatio1610({
      width: '1920',
      height: '',
      unit: 'px',
      lastEdited: 'width',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.height, 1200);
  });

  it('rejects zero / negative / blank', () => {
    assert.ok(
      evaluateAspectRatio1610({
        ...createEmptyInput(),
        width: '0',
        lastEdited: 'width',
      }).errors.width
    );
    assert.ok(
      evaluateAspectRatio1610({
        ...createEmptyInput(),
        height: '-5',
        lastEdited: 'height',
      }).errors.height
    );
    assert.ok(
      evaluateAspectRatio1610(createEmptyInput()).errors.width
    );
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
