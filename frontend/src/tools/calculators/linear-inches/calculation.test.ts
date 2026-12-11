import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateLinearInches,
  convertFromInches,
  convertToInches,
  formatLinearInches,
  reexpressInUnit,
} from './calculation';
import { CM_PER_INCH, createBlankInput, createEmptyInput } from './types';
import { evaluateLinearInches } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('linear-inches', () => {
  it('30+20+12 = 62', () => {
    const r = calculateLinearInches({
      length: 30,
      lengthUnit: 'in',
      width: 20,
      widthUnit: 'in',
      height: 12,
      heightUnit: 'in',
    });
    assert.equal(r.totalLinearInches, 62);
  });

  it('30+18+14 = 62', () => {
    const r = calculateLinearInches({
      length: 30,
      lengthUnit: 'in',
      width: 18,
      widthUnit: 'in',
      height: 14,
      heightUnit: 'in',
    });
    assert.equal(r.totalLinearInches, 62);
  });

  it('24+16+10 = 50', () => {
    const r = calculateLinearInches({
      length: 24,
      lengthUnit: 'in',
      width: 16,
      widthUnit: 'in',
      height: 10,
      heightUnit: 'in',
    });
    assert.equal(r.totalLinearInches, 50);
  });

  it('feet to inches', () => {
    assert.equal(convertToInches(2, 'ft'), 24);
  });

  it('centimeters to inches', () => {
    assert.ok(Math.abs(convertToInches(2.54, 'cm') - 1) < 1e-12);
  });

  it('millimeters to inches', () => {
    assert.ok(Math.abs(convertToInches(25.4, 'mm') - 1) < 1e-12);
  });

  it('meters to inches', () => {
    assert.ok(Math.abs(convertToInches(1, 'm') - 100 / CM_PER_INCH) < 1e-12);
  });

  it('mixed units sum', () => {
    // 1 ft + 12 in + 30.48 cm(=12 in) = 12+12+12 = 36
    const r = calculateLinearInches({
      length: 1,
      lengthUnit: 'ft',
      width: 12,
      widthUnit: 'in',
      height: 30.48,
      heightUnit: 'cm',
    });
    assert.ok(Math.abs(r.totalLinearInches - 36) < 1e-10);
  });

  it('unit change preserves physical length', () => {
    const inches = convertToInches(30, 'cm');
    const back = reexpressInUnit(30, 'cm', 'in');
    assert.ok(Math.abs(back - inches) < 1e-12);
    const roundTrip = reexpressInUnit(back, 'in', 'cm');
    assert.ok(Math.abs(roundTrip - 30) < 1e-10);
  });

  it('reverse conversion', () => {
    assert.equal(convertFromInches(12, 'ft'), 1);
    assert.ok(Math.abs(convertFromInches(1, 'cm') - CM_PER_INCH) < 1e-12);
  });

  it('format trims trailing zeros', () => {
    assert.equal(formatLinearInches(62), '62');
    assert.equal(formatLinearInches(11.811023622), '11.811');
  });

  it('evaluation defaults and blank', () => {
    const ok = evaluateLinearInches(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result!.totalLinearInches, 62);

    const blank = evaluateLinearInches(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.length);
  });

  it('rejects negatives', () => {
    const input = createEmptyInput();
    input.width = '-1';
    const ev = evaluateLinearInches(input);
    assert.equal(ev.result, null);
    assert.ok(ev.errors.width);
  });

  it('locks WORKED_EXAMPLE outputs', () => {
    const r = calculateLinearInches({ ...WORKED_EXAMPLE.inputs });
    assert.equal(r.totalLinearInches, WORKED_EXAMPLE.outputs.totalLinearInches);
    assert.ok(Math.abs(r.totalLinearCm - WORKED_EXAMPLE.outputs.totalLinearCm) < 1e-6);
    assert.equal(r.vs62Label, WORKED_EXAMPLE.outputs.vs62Label);
  });
});
